import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiResponseSchema, PetSchema } from '../components'

export const postPet = os
  .route({
    method: 'POST',
    path: '/pet',
    tags: ['pet'],
    summary: 'Add a new pet to the store',
    successStatus: 201,
  })
  .input(PetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPet = os
  .route({ method: 'PUT', path: '/pet', tags: ['pet'], summary: 'Update an existing pet' })
  .input(PetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPetFindByStatus = os
  .route({
    method: 'GET',
    path: '/pet/findByStatus',
    tags: ['pet'],
    summary: 'Finds Pets by status',
    description: 'Multiple status values can be provided with comma separated strings',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      status: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['available', 'pending', 'sold']).default('available')),
      ),
    }),
  )
  .output(z.array(PetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPetFindByTags = os
  .route({
    method: 'GET',
    path: '/pet/findByTags',
    tags: ['pet'],
    summary: 'Finds Pets by tags',
    description:
      'Muliple tags can be provided with comma separated strings. Use tag1, tag2, tag3 for testing.',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      tags: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(z.array(PetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPetPetId = os
  .route({
    method: 'GET',
    path: '/pet/{petId}',
    tags: ['pet'],
    summary: 'Find pet by ID',
    description: 'Returns a single pet',
    successDescription: 'successful operation',
  })
  .input(z.object({ petId: z.coerce.bigint().pipe(z.int64()) }))
  .output(PetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPetPetId = os
  .route({
    method: 'POST',
    path: '/pet/{petId}',
    tags: ['pet'],
    summary: 'Updates a pet in the store with form data',
    successStatus: 201,
  })
  .input(z.object({ petId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePetPetId = os
  .route({
    method: 'DELETE',
    path: '/pet/{petId}',
    tags: ['pet'],
    summary: 'Deletes a pet',
    successStatus: 204,
  })
  .input(z.object({ petId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPetPetIdUploadImage = os
  .route({
    method: 'POST',
    path: '/pet/{petId}/uploadImage',
    tags: ['pet'],
    summary: 'uploads an image',
    successDescription: 'successful operation',
  })
  .input(z.object({ petId: z.coerce.bigint().pipe(z.int64()) }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
