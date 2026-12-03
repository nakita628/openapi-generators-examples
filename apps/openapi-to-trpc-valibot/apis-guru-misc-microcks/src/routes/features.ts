import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const featuresRouter = t.router({
  getFeaturesConfig: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
