import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const swaggerDocJsonRouter = t.router({
  getSwaggerDocJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
