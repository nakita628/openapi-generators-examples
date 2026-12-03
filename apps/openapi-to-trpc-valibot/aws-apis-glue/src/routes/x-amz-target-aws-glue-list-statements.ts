import { initTRPC, TRPCError } from '@trpc/server'
import { ListStatementsRequestSchema, ListStatementsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListStatementsRouter = t.router({
  postXAmzTargetAWSGlueListStatements: t.procedure
    .input(ListStatementsRequestSchema)
    .output(ListStatementsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
