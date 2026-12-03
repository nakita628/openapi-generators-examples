import { initTRPC, TRPCError } from '@trpc/server'
import { CreateReportGroupInputSchema, CreateReportGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006CreateReportGroupRouter = t.router({
  postXAmzTargetCodeBuild20161006CreateReportGroup: t.procedure
    .input(CreateReportGroupInputSchema)
    .output(CreateReportGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
