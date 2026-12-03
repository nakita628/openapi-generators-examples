import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateRegexPatternSetRequestSchema,
  UpdateRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729UpdateRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20190729UpdateRegexPatternSet: t.procedure
    .input(UpdateRegexPatternSetRequestSchema)
    .output(UpdateRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
