import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
}
