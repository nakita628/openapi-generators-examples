import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const realTimeRouter = t.router({
  postRealTime: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
