import { randomInt } from 'crypto';

import { Pet } from '../models/pet';

const nextPetId = (): number => randomInt(1_000_000_000, 9_000_000_000);

export const createPetPayload = (overrides: Partial<Pet> = {}): Pet => {
  const id = overrides.id ?? nextPetId();

  return {
    id,
    name: `qe-pet-${id}`,
    photoUrls: [`https://example.com/pets/${id}.jpg`],
    status: 'available',
    ...overrides,
  };
};
