import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const signingKeyPubRouter = t.router({
  getSigningKeyPub: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
