import { expectPetArray, expectPetMatchesPayload, expectPetNotFound } from '../assertions/petAssertions';
import { PetClient } from '../clients/petClient';
import { createPetPayload } from '../factories/petFactory';
import { Pet, PetStatus } from '../models/pet';

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

describe('Swagger Petstore Pet API', () => {
  const petClient = new PetClient();
  const createdPetIds: number[] = [];

  // findByStatus can lag behind creation on the shared Petstore instance, so poll a bounded
  // number of times for our own pet instead of asserting on a single eventually-consistent response.
  const findCreatedPetByStatus = async (status: PetStatus, petId: number): Promise<Pet | undefined> => {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const findResponse = await petClient.findPetsByStatus(status);

      expect(findResponse.status).toBe(200);
      const pets = expectPetArray(findResponse.data);
      const createdPet = pets.find((pet) => pet.id === petId);
      if (createdPet) {
        return createdPet;
      }

      await delay(500);
    }

    return undefined;
  };

  afterEach(async () => {
    await Promise.allSettled(
      createdPetIds.splice(0).map(async (petId) => {
        await petClient.deletePet(petId);
      }),
    );
  });

  it('creates a pet', async () => {
    const payload = createPetPayload();

    const createResponse = await petClient.createPet(payload);
    createdPetIds.push(payload.id);

    expect(createResponse.status).toBe(200);
    expectPetMatchesPayload(createResponse.data, payload);
  });

  it('gets a created pet by id', async () => {
    const payload = createPetPayload();

    const createResponse = await petClient.createPet(payload);
    createdPetIds.push(payload.id);

    expect(createResponse.status).toBe(200);

    const getResponse = await petClient.getPetById(payload.id);

    expect(getResponse.status).toBe(200);
    expectPetMatchesPayload(getResponse.data, payload);
  });

  it('updates a created pet', async () => {
    const payload = createPetPayload();
    const updatedPayload = {
      ...payload,
      name: `${payload.name}-updated`,
      status: 'sold' as const,
    };

    const createResponse = await petClient.createPet(payload);
    createdPetIds.push(payload.id);

    expect(createResponse.status).toBe(200);

    const updateResponse = await petClient.updatePet(updatedPayload);

    expect(updateResponse.status).toBe(200);
    expectPetMatchesPayload(updateResponse.data, updatedPayload);

    const getResponse = await petClient.getPetById(payload.id);

    expect(getResponse.status).toBe(200);
    expectPetMatchesPayload(getResponse.data, updatedPayload);
  });

  it('finds a created pet by status', async () => {
    const payload = createPetPayload({ status: 'pending' });

    const createResponse = await petClient.createPet(payload);
    createdPetIds.push(payload.id);

    expect(createResponse.status).toBe(200);

    // Assert only on data we own. The full findByStatus result is shared, mutable global state
    // (other users' pets, inconsistent statuses), so we do not assert on the whole collection.
    const createdPet = await findCreatedPetByStatus(payload.status, payload.id);

    expect(createdPet).toBeDefined();
    expectPetMatchesPayload(createdPet, payload);
  });

  it('deletes a created pet', async () => {
    const payload = createPetPayload();

    const createResponse = await petClient.createPet(payload);
    createdPetIds.push(payload.id);

    expect(createResponse.status).toBe(200);

    const deleteResponse = await petClient.deletePet(payload.id);
    createdPetIds.splice(createdPetIds.indexOf(payload.id), 1);

    expect(deleteResponse.status).toBe(200);

    const getResponse = await petClient.getPetById(payload.id);

    expectPetNotFound(getResponse);
  });

  it('returns not found for a non-existing pet', async () => {
    // The factory draws ids from a large random range, so an un-created id is almost
    // certainly absent. Collisions with real Petstore data are possible but negligible.
    const unlikelyPetId = createPetPayload().id;

    const getResponse = await petClient.getPetById(unlikelyPetId);

    expectPetNotFound(getResponse);
  });
});
