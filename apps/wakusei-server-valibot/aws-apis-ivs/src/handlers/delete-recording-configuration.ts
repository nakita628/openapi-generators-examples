import { os } from '@orpc/server'
import * as v from 'valibot'

export const postDeleteRecordingConfiguration = os
  .route({
    method: 'POST',
    path: '/DeleteRecordingConfiguration',
    description:
      '<p>Deletes the recording configuration for the specified ARN.</p> <p>If you try to delete a recording configuration that is associated with a channel, you will get an error (409 ConflictException). To avoid this, for all channels that reference the recording configuration, first use <a>UpdateChannel</a> to set the <code>recordingConfigurationArn</code> field to an empty string, then use DeleteRecordingConfiguration.</p>',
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
        v.description('ARN of the recording configuration to be deleted.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
