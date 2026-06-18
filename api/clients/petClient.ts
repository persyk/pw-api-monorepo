import { AxiosInstance, AxiosResponse } from 'axios';

import { apiConfig } from '../config/apiConfig';
import { ApiResult } from '../models/http';
import { Pet, PetStatus, PetstoreError, PetstoreMessage } from '../models/pet';
import { createHttpClient } from './httpClient';

const toResult = <T>(response: AxiosResponse<T>): ApiResult<T> => ({
  status: response.status,
  data: response.data,
});

export class PetClient {
  private readonly client: AxiosInstance;

  constructor(baseURL = apiConfig.baseURL) {
    this.client = createHttpClient(baseURL);
  }

  async createPet(payload: Pet): Promise<ApiResult<Pet | PetstoreError>> {
    return toResult(await this.client.post<Pet | PetstoreError>('/pet', payload));
  }

  async getPetById(id: number): Promise<ApiResult<Pet | PetstoreError>> {
    return toResult(await this.client.get<Pet | PetstoreError>(`/pet/${id}`));
  }

  async updatePet(payload: Pet): Promise<ApiResult<Pet | PetstoreError>> {
    return toResult(await this.client.put<Pet | PetstoreError>('/pet', payload));
  }

  async deletePet(id: number): Promise<ApiResult<PetstoreMessage>> {
    return toResult(await this.client.delete<PetstoreMessage>(`/pet/${id}`));
  }

  async findPetsByStatus(status: PetStatus): Promise<ApiResult<Pet[] | PetstoreError>> {
    return toResult(
      await this.client.get<Pet[] | PetstoreError>('/pet/findByStatus', { params: { status } }),
    );
  }
}
