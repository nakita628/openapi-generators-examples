import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteReportGroupInputSchema, DeleteReportGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteReportGroupRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteReportGroup: t.procedure
    .input(DeleteReportGroupInputSchema)
    .output(DeleteReportGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
