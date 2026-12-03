import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteSignalingChannelOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteSignalingChannelRouter = t.router({
  postDeleteSignalingChannel: t.procedure
    .input(
      z.object({
        ChannelARN: z
          .string()
          .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
          }),
        CurrentVersion: z
          .string()
          .regex(/[a-zA-Z0-9]+/)
          .min(1)
          .max(64)
          .meta({
            description:
              'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
          })
          .exactOptional(),
      }),
    )
    .output(DeleteSignalingChannelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
