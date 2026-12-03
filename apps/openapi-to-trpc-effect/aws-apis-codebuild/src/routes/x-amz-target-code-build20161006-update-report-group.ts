import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateReportGroupInputSchema, UpdateReportGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006UpdateReportGroupRouter = t.router({
  postXAmzTargetCodeBuild20161006UpdateReportGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateReportGroupInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateReportGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
