import { os } from '@orpc/server'
import { type } from 'arktype'
import { BrandRespSchema } from '../components'

export const getGetBrands = os
  .route({
    method: 'GET',
    path: '/getBrands',
    tags: ['Static Data', 'Starter Plan Or Greater'],
    summary: 'Get a list of brand names',
    description:
      'Get vehicle brand names. \n\nThese names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
    successDescription: 'Successful Response',
  })
  .input(type({ jwt: type('string') }))
  .output(BrandRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
