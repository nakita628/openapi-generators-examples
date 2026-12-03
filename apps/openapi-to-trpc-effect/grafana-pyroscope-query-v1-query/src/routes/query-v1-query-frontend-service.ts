import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryV1QueryRequestSchema, QueryV1QueryResponseSchema } from '../components'

const t = initTRPC.create()

export const queryV1QueryFrontendServiceRouter = t.router({
  postQueryV1QueryFrontendServiceQuery: t.procedure
    .input(Schema.toStandardSchemaV1(QueryV1QueryRequestSchema))
    .output(Schema.toStandardSchemaV1(QueryV1QueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
