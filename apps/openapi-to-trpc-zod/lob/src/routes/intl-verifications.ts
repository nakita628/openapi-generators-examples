import { initTRPC, TRPCError } from '@trpc/server'
import { IntlVerificationSchema, IntlVerificationWritableSchema } from '../components'

const t = initTRPC.create()

export const intlVerificationsRouter = t.router({
  postIntlVerifications: t.procedure
    .input(IntlVerificationWritableSchema)
    .output(IntlVerificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
