import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteRegexPatternSet: t.procedure
    .input(DeleteRegexPatternSetRequestSchema)
    .output(DeleteRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
