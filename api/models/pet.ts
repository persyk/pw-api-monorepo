export type PetStatus = 'available' | 'pending' | 'sold';

export type Category = {
  id?: number;
  name?: string;
};

export type Tag = {
  id?: number;
  name?: string;
};

export type Pet = {
  id: number;
  name: string;
  photoUrls: string[];
  category?: Category;
  tags?: Tag[];
  status: PetStatus;
};

// Swagger Petstore returns this { code, type, message } envelope for both
// error responses and some success responses (e.g. a successful DELETE).
export type PetstoreMessage = {
  code?: number;
  type?: string;
  message?: string;
};

export type PetstoreError = PetstoreMessage;
