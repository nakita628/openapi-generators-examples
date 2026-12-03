import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateReportGroupInputSchema, CreateReportGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006CreateReportGroupRouter = t.router({
  postXAmzTargetCodeBuild20161006CreateReportGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateReportGroupInputSchema))
    .output(Schema.toStandardSchemaV1(CreateReportGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
