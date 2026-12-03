import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const healthcheckRouter = t.router({
  getHealthcheck: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
