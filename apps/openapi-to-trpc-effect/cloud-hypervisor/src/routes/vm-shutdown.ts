import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const vmShutdownRouter = t.router({
  putVmShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
