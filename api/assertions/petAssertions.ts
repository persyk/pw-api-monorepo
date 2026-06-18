import { ApiResult } from '../models/http';
import { Pet, PetStatus, PetstoreError } from '../models/pet';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

export const expectPetMatchesPayload = (actual: unknown, expected: Pet): void => {
  expect(isRecord(actual)).toBe(true);
  expect(actual).toMatchObject({
    id: expected.id,
    name: expected.name,
    status: expected.status,
  });
};

export const expectPetArray = (actual: unknown): Pet[] => {
  expect(Array.isArray(actual)).toBe(true);

  return actual as Pet[];
};

export const expectPetNotFound = (response: ApiResult<Pet | PetstoreError>): void => {
  expect(response.status).toBe(404);
  expect(response.data).toMatchObject({
    message: 'Pet not found',
  });
};

