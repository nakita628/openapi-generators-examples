import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const denyRouter = t.router({
  getDeny: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
