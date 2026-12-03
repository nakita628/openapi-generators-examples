import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDeleteRecordingConfiguration = os
  .route({
    method: 'POST',
    path: '/DeleteRecordingConfiguration',
    description:
      '<p>Deletes the recording configuration for the specified ARN.</p> <p>If you try to delete a recording configuration that is associated with a channel, you will get an error (409 ConflictException). To avoid this, for all channels that reference the recording configuration, first use <a>UpdateChannel</a> to set the <code>recordingConfigurationArn</code> field to an empty string, then use DeleteRecordingConfiguration.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      arn: type('string')
        .and(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('ARN of the recording configuration to be deleted.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
