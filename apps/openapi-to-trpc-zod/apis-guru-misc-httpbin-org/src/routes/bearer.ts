import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const bearerRouter = t.router({
  getBearer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
