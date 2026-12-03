import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const readRouter = t.router({
  postRead: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
