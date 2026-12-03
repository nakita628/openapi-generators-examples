import { initTRPC, TRPCError } from '@trpc/server'
import { QueryRequestSchema, QueryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceQueryRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceQuery: t.procedure
    .input(QueryRequestSchema)
    .output(QueryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
