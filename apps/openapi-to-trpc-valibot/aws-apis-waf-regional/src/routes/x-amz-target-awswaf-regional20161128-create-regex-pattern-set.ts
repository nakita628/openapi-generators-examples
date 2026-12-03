import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateRegexPatternSetRequestSchema,
  CreateRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateRegexPatternSet: t.procedure
    .input(CreateRegexPatternSetRequestSchema)
    .output(CreateRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
