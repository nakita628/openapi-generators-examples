import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const publickeyRouter = t.router({
  getPublickey: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
