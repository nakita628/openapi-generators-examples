import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteRegexPatternSet: t.procedure
    .input(DeleteRegexPatternSetRequestSchema)
    .output(DeleteRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
