import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const uuidRouter = t.router({
  getUuid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
