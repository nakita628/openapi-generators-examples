import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const timezoneTxtRouter = t.router({
  getTimezoneTxt: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
