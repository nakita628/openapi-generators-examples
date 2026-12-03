import { initTRPC, TRPCError } from '@trpc/server'
import { AnalyzeIDRequestSchema, AnalyzeIDResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractAnalyzeIDRouter = t.router({
  postXAmzTargetTextractAnalyzeID: t.procedure
    .input(AnalyzeIDRequestSchema)
    .output(AnalyzeIDResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
