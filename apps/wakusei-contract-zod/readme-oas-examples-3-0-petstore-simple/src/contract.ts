import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getPetId: oc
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
    ),
  putPetId: oc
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
    ),
}
