import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const vmPowerButtonRouter = t.router({
  putVmPowerButton: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
