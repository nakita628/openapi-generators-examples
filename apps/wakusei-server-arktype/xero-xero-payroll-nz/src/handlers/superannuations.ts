import { os } from '@orpc/server'
import { type } from 'arktype'
import { BenefitSchema, SuperannuationObjectSchema, SuperannuationsSchema } from '../components'

export const getSuperannuations = os
  .route({
    method: 'GET',
    path: '/Superannuations',
    tags: ['PayrollNz'],
    summary: 'Retrieves superannuations',
    successDescription: 'search results matching criteria',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SuperannuationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuperannuations = os
  .route({
    method: 'POST',
    path: '/Superannuations',
    tags: ['PayrollNz'],
    summary: 'Creates a new superannuation',
    successDescription: 'search results matching criteria',
  })
  .input(BenefitSchema)
  .output(SuperannuationObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuperannuationsSuperannuationID = os
  .route({
    method: 'GET',
    path: '/Superannuations/{SuperannuationID}',
    tags: ['PayrollNz'],
    summary: 'Retrieves a specific superannuation using a unique superannuation ID',
    successDescription: 'search results matching criteria',
  })
  .input(type({ SuperannuationID: type('string.uuid') }))
  .output(SuperannuationObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
