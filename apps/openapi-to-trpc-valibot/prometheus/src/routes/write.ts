import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const writeRouter = t.router({
  postWrite: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
