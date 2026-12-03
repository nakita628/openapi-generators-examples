import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const vmPauseRouter = t.router({
  putVmPause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
