import { initTRPC, TRPCError } from '@trpc/server'
import { GetRegexPatternSetRequestSchema, GetRegexPatternSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20190729GetRegexPatternSet: t.procedure
    .input(GetRegexPatternSetRequestSchema)
    .output(GetRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
