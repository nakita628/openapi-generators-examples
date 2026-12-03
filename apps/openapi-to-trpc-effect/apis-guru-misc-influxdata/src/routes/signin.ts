import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const signinRouter = t.router({
  postSignin: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
