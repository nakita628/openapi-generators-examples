import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RpcRequestSchema, RpcResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(Schema.toStandardSchemaV1(RpcRequestSchema))
    .output(Schema.toStandardSchemaV1(RpcResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
