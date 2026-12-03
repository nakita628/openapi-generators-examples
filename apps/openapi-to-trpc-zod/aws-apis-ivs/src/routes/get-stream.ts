import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetStreamResponseSchema } from '../components'

const t = initTRPC.create()

export const GetStreamRouter = t.router({
  postGetStream: t.procedure
    .input(
      z.object({
        channelArn: z
          .string()
          .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
          .min(1)
          .max(128)
          .meta({ description: 'Channel ARN for stream to be accessed.' }),
      }),
    )
    .output(GetStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
