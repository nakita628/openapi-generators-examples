import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const signoutRouter = t.router({
  postSignout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
