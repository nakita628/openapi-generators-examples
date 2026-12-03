import { os } from '@orpc/server'
import * as z from 'zod'
import { ListFleetMetricsResponseSchema } from '../components'

export const getFleetMetrics = os
  .route({
    method: 'GET',
    path: '/fleet-metrics',
    description:
      '<p>Lists all your fleet metrics. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListFleetMetrics</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListFleetMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
