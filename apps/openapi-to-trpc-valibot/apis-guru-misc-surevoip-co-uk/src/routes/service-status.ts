import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const serviceStatusRouter = t.router({
  getServiceStatus: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
