import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeSignalingChannelOutputSchema } from '../components'

export const postDescribeSignalingChannel = os
  .route({
    method: 'POST',
    path: '/describeSignalingChannel',
    description:
      'Returns the most current information about the signaling channel. You must specify either the name or the Amazon Resource Name (ARN) of the channel that you want to describe.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        ChannelName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the signaling channel that you want to describe.'),
        ),
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The ARN of the signaling channel that you want to describe.'),
        ),
      }),
    ),
  )
  .output(DescribeSignalingChannelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
