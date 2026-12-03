import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const vmNmiRouter = t.router({
  putVmNmi: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
