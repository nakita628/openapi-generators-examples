import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const test2Router = t.router({
  getTest2: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
