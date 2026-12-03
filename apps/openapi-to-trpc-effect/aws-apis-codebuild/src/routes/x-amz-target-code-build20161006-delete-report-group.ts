import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteReportGroupInputSchema, DeleteReportGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteReportGroupRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteReportGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteReportGroupInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteReportGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
