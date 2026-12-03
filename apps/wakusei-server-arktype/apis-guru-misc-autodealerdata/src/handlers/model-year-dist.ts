import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelYearDistRespSchema } from '../components'

export const getModelYearDist = os
  .route({
    method: 'GET',
    path: '/modelYearDist',
    tags: ['Sales Data', 'Starter Plan Or Greater'],
    summary: 'Used market share of model year by model',
    description:
      'Market share of used vehicles over the last 45 days by model and year. All values are relative to vehicles of the same model.\nFor example: a percentOfMarket value of 25, year of 2017, and modelName of Camry means that 25% of used Camrys on the market \nin the given region over the last 45 days were from the 2017 model year.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      jwt: type('string'),
      modelName: type('string'),
      brandName: type('string'),
      'regionName?': type('string'),
    }),
  )
  .output(ModelYearDistRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
