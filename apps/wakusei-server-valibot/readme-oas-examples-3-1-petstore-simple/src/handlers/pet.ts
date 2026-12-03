import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPetId = os
  .route({
    method: 'GET',
    path: '/pet/{id}',
    tags: ['pet'],
    summary: 'Find a pet',
    description: 'This operation will find a pet in the database.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPetId = os
  .route({
    method: 'PUT',
    path: '/pet/{id}',
    tags: ['pet'],
    summary: 'Update a pet',
    description: 'This operation will update a pet in the database.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
