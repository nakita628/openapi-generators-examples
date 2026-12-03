import { os } from '@orpc/server'
import * as z from 'zod'
import { GetAnomalyGroupResponseSchema } from '../components'

export const postGetAnomalyGroup = os
  .route({
    method: 'POST',
    path: '/GetAnomalyGroup',
    description: 'Returns details about a group of anomalous metrics.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AnomalyGroupId: z
        .string()
        .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
        .max(63)
        .meta({ description: 'The ID of the anomaly group.' }),
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    }),
  )
  .output(GetAnomalyGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
