import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const userRouter = t.router({
  postUserHerokuKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
