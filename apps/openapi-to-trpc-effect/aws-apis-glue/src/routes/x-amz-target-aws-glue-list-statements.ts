import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListStatementsRequestSchema, ListStatementsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListStatementsRouter = t.router({
  postXAmzTargetAWSGlueListStatements: t.procedure
    .input(Schema.toStandardSchemaV1(ListStatementsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListStatementsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
