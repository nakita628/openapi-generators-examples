import { os } from '@orpc/server'
import { type } from 'arktype'
import { ThreeDSecureSchema } from '../components'

export const get3dsecure = os
  .route({
    method: 'GET',
    path: '/3dsecure',
    tags: ['3D Secure'],
    summary: 'Retrieve a list of ThreeDSecure entries',
    successDescription: 'A list was retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(ThreeDSecureSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post3dsecure = os
  .route({
    method: 'POST',
    path: '/3dsecure',
    tags: ['3D Secure'],
    summary: 'Create a ThreeDSecure entry',
    description: 'Create a ThreeDSecure entry.\n',
    successStatus: 201,
    successDescription: 'ThreeDSecure entry was created.',
  })
  .input(ThreeDSecureSchema)
  .output(ThreeDSecureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get3dsecureId = os
  .route({
    method: 'GET',
    path: '/3dsecure/{id}',
    tags: ['3D Secure'],
    summary: 'Retrieve a ThreeDSecure entry',
    description: 'Retrieve a ThreeDSecure entry with specified identifier string.\n',
    successDescription: 'ThreeDSecure entry was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(ThreeDSecureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
