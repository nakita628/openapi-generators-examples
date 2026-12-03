import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TwilioMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const twilioRouter = t.router({
  getTwilio: t.procedure
    .input(
      z.object({
        to: z.string(),
        message: z.string().exactOptional(),
        base64_message: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTwilio: t.procedure
    .input(TwilioMessageRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
