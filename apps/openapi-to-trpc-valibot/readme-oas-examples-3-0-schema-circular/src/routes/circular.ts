import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const circularRouter = t.router({
  putCircular: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
