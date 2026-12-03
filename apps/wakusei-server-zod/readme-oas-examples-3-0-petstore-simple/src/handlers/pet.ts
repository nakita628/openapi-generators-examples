import { os } from '@orpc/server'
import * as z from 'zod'

export const getPetId = os
  .route({
    method: 'GET',
    path: '/pet/{id}',
    tags: ['pet'],
    summary: 'Find a pet',
    description: 'This operation will find a pet in the database.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
