import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetStreamResponseSchema } from '../components'

export const postGetStream = os
  .route({
    method: 'POST',
    path: '/GetStream',
    description: 'Gets information about the active (live) stream on a specified channel.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      channelArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('Channel ARN for stream to be accessed.'),
      ),
    }),
  )
  .output(GetStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
