import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const accountVerifyRouter = t.router({
  putAccountVerifySend: t.procedure
    .input(
      z
        .object({
          country: z.string().exactOptional(),
          type: z.string().exactOptional(),
          user_phone: z.string().exactOptional(),
        })
        .meta({ examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountVerifyVerifyActivationToken: t.procedure
    .input(z.object({ activation_token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
