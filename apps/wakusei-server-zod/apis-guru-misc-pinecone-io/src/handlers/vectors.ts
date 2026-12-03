import { os } from '@orpc/server'
import {
  DeleteRequestSchema,
  DeleteResponseSchema,
  FetchRequestSchema,
  FetchResponseSchema,
  UpdateRequestSchema,
  UpdateResponseSchema,
  UpsertRequestSchema,
  UpsertResponseSchema,
} from '../components'

export const postVectorsDelete = os
  .route({
    method: 'POST',
    path: '/vectors/delete',
    tags: ['Vector Operations'],
    summary: 'Delete',
    description:
      'The `Delete` operation deletes vectors, by id, from a single namespace. You can delete items by their id, from a single namespace.',
    successDescription: 'A successful response',
  })
  .input(DeleteRequestSchema)
  .output(DeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVectorsFetch = os
  .route({
    method: 'POST',
    path: '/vectors/fetch',
    tags: ['Vector Operations'],
    summary: 'Fetch',
    description:
      'The `Fetch` operation looks up and returns vectors, by ID, from a single namespace. The returned vectors include the vector data and/or metadata.',
    successDescription: 'A successful response',
  })
  .input(FetchRequestSchema)
  .output(FetchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVectorsUpdate = os
  .route({
    method: 'POST',
    path: '/vectors/update',
    tags: ['Vector Operations'],
    summary: 'Fetch',
    description:
      'The `Update` operation updates vector in a namespace. If a value is included, it will overwrite the previous value. If a set_metadata is included, the values of the fields specified in it will be added or overwrite the previous value.',
    successDescription: 'A successful response',
  })
  .input(UpdateRequestSchema)
  .output(UpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVectorsUpsert = os
  .route({
    method: 'POST',
    path: '/vectors/upsert',
    tags: ['Vector Operations'],
    summary: 'Upsert',
    description:
      'The Upsert operation writes vectors into a namespace. If a new value is upserted for an existing vector id, it will overwrite the previous value.',
    successDescription: 'A successful response',
  })
  .input(UpsertRequestSchema)
  .output(UpsertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
