import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const emulationOutputRouter = t.router({
  postEmulationOutput: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
