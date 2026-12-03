import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const operationRouter = t.router({
  postOperation: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
