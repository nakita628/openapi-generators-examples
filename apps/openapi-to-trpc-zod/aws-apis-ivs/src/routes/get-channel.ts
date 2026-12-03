import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetChannelResponseSchema } from '../components'

const t = initTRPC.create()

export const GetChannelRouter = t.router({
  postGetChannel: t.procedure
    .input(
      z.object({
        arn: z
          .string()
          .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
          .min(1)
          .max(128)
          .meta({
            description: 'ARN of the channel for which the configuration is to be retrieved.',
          }),
      }),
    )
    .output(GetChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
