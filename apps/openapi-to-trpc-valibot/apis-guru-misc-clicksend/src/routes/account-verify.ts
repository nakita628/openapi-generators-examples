import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const accountVerifyRouter = t.router({
  putAccountVerifySend: t.procedure
    .input(
      v.pipe(
        v.partial(v.object({ country: v.string(), type: v.string(), user_phone: v.string() })),
        v.metadata({ examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountVerifyVerifyActivationToken: t.procedure
    .input(v.object({ activation_token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
