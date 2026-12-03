import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryV1InvokeRequestSchema, QueryV1InvokeResponseSchema } from '../components'

const t = initTRPC.create()

export const queryV1QueryBackendServiceRouter = t.router({
  postQueryV1QueryBackendServiceInvoke: t.procedure
    .input(Schema.toStandardSchemaV1(QueryV1InvokeRequestSchema))
    .output(Schema.toStandardSchemaV1(QueryV1InvokeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
