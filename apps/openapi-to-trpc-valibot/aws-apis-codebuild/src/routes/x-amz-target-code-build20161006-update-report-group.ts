import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateReportGroupInputSchema, UpdateReportGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006UpdateReportGroupRouter = t.router({
  postXAmzTargetCodeBuild20161006UpdateReportGroup: t.procedure
    .input(UpdateReportGroupInputSchema)
    .output(UpdateReportGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
