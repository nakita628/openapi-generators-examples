import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const areacodesRouter = t.router({
  getAreacodes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
