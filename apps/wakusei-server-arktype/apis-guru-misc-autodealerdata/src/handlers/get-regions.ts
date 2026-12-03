import { os } from '@orpc/server'
import { type } from 'arktype'
import { RegionRespSchema } from '../components'

export const getGetRegions = os
  .route({
    method: 'GET',
    path: '/getRegions',
    tags: ['Static Data', 'Starter Plan Or Greater'],
    summary: 'Get a list of region names',
    description:
      'Get region names. These names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
    successDescription: 'Successful Response',
  })
  .input(type({ jwt: type('string') }))
  .output(RegionRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
