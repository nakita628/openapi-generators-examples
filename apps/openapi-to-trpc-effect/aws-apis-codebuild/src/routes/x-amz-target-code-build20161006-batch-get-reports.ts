import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetReportsInputSchema, BatchGetReportsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006BatchGetReportsRouter = t.router({
  postXAmzTargetCodeBuild20161006BatchGetReports: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetReportsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetReportsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
