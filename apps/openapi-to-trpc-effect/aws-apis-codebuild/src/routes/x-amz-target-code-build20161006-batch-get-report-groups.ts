import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetReportGroupsInputSchema, BatchGetReportGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchGetReportGroupsRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchGetReportGroups: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetReportGroupsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetReportGroupsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
