import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const cleanRouter = t.router({
  headClean: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
