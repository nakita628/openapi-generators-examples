import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetRecordingConfigurationResponseSchema } from '../components'

export const postGetRecordingConfiguration = os
  .route({
    method: 'POST',
    path: '/GetRecordingConfiguration',
    description: 'Gets the recording configuration for the specified ARN.',
    successDescription: 'Success',
  })
  .input(
    type({
      arn: type('string')
        .and(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the recording configuration to be retrieved.'),
    }),
  )
  .output(GetRecordingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
