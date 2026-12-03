import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryRequestSchema, QueryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceQueryRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceQuery: t.procedure
    .input(Schema.toStandardSchemaV1(QueryRequestSchema))
    .output(Schema.toStandardSchemaV1(QueryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
