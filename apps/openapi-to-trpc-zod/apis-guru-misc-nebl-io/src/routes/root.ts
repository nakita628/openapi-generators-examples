import { initTRPC, TRPCError } from '@trpc/server'
import { RpcRequestSchema, RpcResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(RpcRequestSchema)
    .output(RpcResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
