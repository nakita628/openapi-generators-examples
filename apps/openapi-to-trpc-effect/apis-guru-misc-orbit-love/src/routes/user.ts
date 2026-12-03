import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
