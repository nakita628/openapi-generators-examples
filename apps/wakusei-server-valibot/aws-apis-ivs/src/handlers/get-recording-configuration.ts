import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetRecordingConfigurationResponseSchema } from '../components'

export const postGetRecordingConfiguration = os
  .route({
    method: 'POST',
    path: '/GetRecordingConfiguration',
    description: 'Gets the recording configuration for the specified ARN.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(0),
          v.maxCodePoints(128),
        ),
        v.description('ARN of the recording configuration to be retrieved.'),
      ),
    }),
  )
  .output(GetRecordingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
