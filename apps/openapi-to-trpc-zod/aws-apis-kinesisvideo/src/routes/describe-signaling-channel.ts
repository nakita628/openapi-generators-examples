import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeSignalingChannelOutputSchema } from '../components'

const t = initTRPC.create()

export const describeSignalingChannelRouter = t.router({
  postDescribeSignalingChannel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
