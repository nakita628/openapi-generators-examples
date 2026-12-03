import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ChannelName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the signaling channel that you want to describe.' })
        .exactOptional(),
      ChannelARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({ description: 'The ARN of the signaling channel that you want to describe.' })
        .exactOptional(),
    }),
  )
  .output(DescribeSignalingChannelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
