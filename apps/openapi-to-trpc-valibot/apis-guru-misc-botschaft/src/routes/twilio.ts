import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TwilioMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const twilioRouter = t.router({
  getTwilio: t.procedure
    .input(
      v.object({
        to: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTwilio: t.procedure
    .input(TwilioMessageRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
