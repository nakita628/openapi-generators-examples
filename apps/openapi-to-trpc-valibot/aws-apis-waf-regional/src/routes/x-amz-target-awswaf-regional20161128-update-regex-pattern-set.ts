import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateRegexPatternSetRequestSchema,
  UpdateRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateRegexPatternSet: t.procedure
    .input(UpdateRegexPatternSetRequestSchema)
    .output(UpdateRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
