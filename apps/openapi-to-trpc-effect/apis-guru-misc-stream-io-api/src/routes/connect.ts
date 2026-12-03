import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const connectRouter = t.router({
  getConnect: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
