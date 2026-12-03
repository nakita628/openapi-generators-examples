import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetQueryResultsRequestSchema, GetQueryResultsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328GetQueryResultsRouter = t.router({
  postXAmzTargetLogs20140328GetQueryResults: t.procedure
    .input(Schema.toStandardSchemaV1(GetQueryResultsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetQueryResultsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
