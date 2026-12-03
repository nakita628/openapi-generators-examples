import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateRegexPatternSetRequestSchema,
  CreateRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729CreateRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20190729CreateRegexPatternSet: t.procedure
    .input(CreateRegexPatternSetRequestSchema)
    .output(CreateRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
