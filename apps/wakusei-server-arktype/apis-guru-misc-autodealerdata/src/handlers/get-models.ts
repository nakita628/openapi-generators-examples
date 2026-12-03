import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelRespSchema } from '../components'

export const getGetModels = os
  .route({
    method: 'GET',
    path: '/getModels',
    tags: ['Static Data', 'Starter Plan Or Greater'],
    summary: 'Get a list of model names',
    description:
      'Get brand model names for currently active models. This endpoint does not return model names that have been discontinued or have \nsold less than 10 vehicles in the last month and a half.\n\nThese names are used as arguments for other endpoints. The names are generally not case sensitive\nwhen used with other endpoints, but it is best practice to use the names returned by this endpoint without changes.',
    successDescription: 'Successful Response',
  })
  .input(type({ jwt: type('string'), brandName: type('string') }))
  .output(ModelRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
