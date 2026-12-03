import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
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
  .input(v.object({ petId: v.string() }))
  .output(PetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
