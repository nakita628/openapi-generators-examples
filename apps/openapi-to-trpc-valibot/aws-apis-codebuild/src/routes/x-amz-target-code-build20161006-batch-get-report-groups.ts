import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetReportGroupsInputSchema, BatchGetReportGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchGetReportGroupsRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchGetReportGroups: t.procedure
    .input(BatchGetReportGroupsInputSchema)
    .output(BatchGetReportGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
