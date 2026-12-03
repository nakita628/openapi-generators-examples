import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const swaggerRouter = t.router({
  getSwagger: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
