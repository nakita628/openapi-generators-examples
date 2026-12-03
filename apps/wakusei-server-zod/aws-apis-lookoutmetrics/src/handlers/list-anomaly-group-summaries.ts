import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAnomalyGroupSummariesResponseSchema } from '../components'

export const postListAnomalyGroupSummaries = os
  .route({
    method: 'POST',
    path: '/ListAnomalyGroupSummaries',
    description: 'Returns a list of anomaly groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
      SensitivityThreshold: z
        .int()
        .min(0)
        .max(100)
        .meta({ description: 'The minimum severity score for inclusion in the output.' }),
    }),
  )
  .output(ListAnomalyGroupSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
