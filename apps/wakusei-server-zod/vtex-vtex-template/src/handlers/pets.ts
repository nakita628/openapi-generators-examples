import { os } from '@orpc/server'
import * as z from 'zod'
import { PetsSchema } from '../components'

export const getPets = os
  .route({
    method: 'GET',
    path: '/pets',
    tags: ['pets'],
    summary: 'List all pets',
    successDescription: 'An paged array of pets',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPets = os
  .route({
    method: 'POST',
    path: '/pets',
    tags: ['pets'],
    summary: 'Create a pet',
    successStatus: 201,
    successDescription: 'Null response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPetsPetId = os
  .route({
    method: 'GET',
    path: '/pets/{petId}',
    tags: ['pets'],
    summary: 'Info for a specific pet',
    successDescription: 'Expected response to a valid request',
  })
  .input(z.object({ petId: z.string() }))
  .output(PetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
