import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ petId: type('string') }))
  .output(PetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
