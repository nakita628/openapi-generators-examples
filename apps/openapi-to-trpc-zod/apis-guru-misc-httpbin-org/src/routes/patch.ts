import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const patchRouter = t.router({
  patchPatch: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
