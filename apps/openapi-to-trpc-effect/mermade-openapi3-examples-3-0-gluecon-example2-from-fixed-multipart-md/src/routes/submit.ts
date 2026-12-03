import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const submitRouter = t.router({
  postSubmit: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
