import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetStreamSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const GetStreamSessionRouter = t.router({
  postGetStreamSession: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'ARN of the channel resource' }),
        streamId: z
          .string()
          .regex(/^st-[a-zA-Z0-9]+$/)
          .length(26)
          .meta({
            description:
              'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
          })
          .exactOptional(),
      }),
    )
    .output(GetStreamSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
