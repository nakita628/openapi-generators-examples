import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const referralRouter = t.router({
  getReferralAccounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
