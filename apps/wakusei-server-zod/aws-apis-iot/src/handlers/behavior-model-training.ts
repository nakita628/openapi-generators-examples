import { os } from '@orpc/server'
import * as z from 'zod'
import { GetBehaviorModelTrainingSummariesResponseSchema } from '../components'

export const getBehaviorModelTrainingSummaries = os
  .route({
    method: 'GET',
    path: '/behavior-model-training/summaries',
    description:
      '<p> Returns a Device Defender\'s ML Detect Security Profile training model\'s status. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetBehaviorModelTrainingSummaries</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      securityProfileName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(GetBehaviorModelTrainingSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
