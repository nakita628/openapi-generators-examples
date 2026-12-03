import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteReportInputSchema, DeleteReportOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteReportRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteReport: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteReportInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteReportOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
