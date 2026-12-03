import { os } from '@orpc/server'
import * as v from 'valibot'
import { TopModelRespSchema } from '../components'

export const getTopModels = os
  .route({
    method: 'GET',
    path: '/topModels',
    tags: ['Sales Data', 'Starter Plan Or Greater'],
    summary: 'Top models in a given region',
    description:
      "Sales ranking of different models by region over the last 45 days. \nThe <strong>percentOfTopSales</strong> value is the percent of the top seller the model represents. \n\nFor example: a value of 80% means that model sold 8 vehicles for every 10 of the top model sold.\n\nThe other fields represent the model percent of X. The <strong>brandMarketShare</strong> field is that brand's market share of the region\nover the report's time interval.",
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      jwt: v.string(),
      regionName: v.optional(v.optional(v.string(), 'REGION_STATE_CA')),
    }),
  )
  .output(TopModelRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
