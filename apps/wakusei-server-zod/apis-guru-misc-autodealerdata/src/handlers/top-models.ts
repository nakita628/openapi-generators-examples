import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      jwt: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
    }),
  )
  .output(TopModelRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
