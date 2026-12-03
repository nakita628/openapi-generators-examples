import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const vmmShutdownRouter = t.router({
  putVmmShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
