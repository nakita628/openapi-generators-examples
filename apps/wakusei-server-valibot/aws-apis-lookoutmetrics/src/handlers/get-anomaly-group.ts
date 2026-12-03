import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetAnomalyGroupResponseSchema } from '../components'

export const postGetAnomalyGroup = os
  .route({
    method: 'POST',
    path: '/GetAnomalyGroup',
    description: 'Returns details about a group of anomalous metrics.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AnomalyGroupId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
          v.maxCodePoints(63),
        ),
        v.description('The ID of the anomaly group.'),
      ),
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
      ),
    }),
  )
  .output(GetAnomalyGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
