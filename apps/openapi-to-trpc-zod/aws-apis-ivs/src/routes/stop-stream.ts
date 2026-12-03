import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StopStreamResponseSchema } from '../components'

const t = initTRPC.create()

export const StopStreamRouter = t.router({
  postStopStream: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'ARN of the channel for which the stream is to be stopped.' }),
      }),
    )
    .output(StopStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
