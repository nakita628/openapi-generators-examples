import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateRegexPatternSetRequestSchema,
  UpdateRegexPatternSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateRegexPatternSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateRegexPatternSet: t.procedure
    .input(UpdateRegexPatternSetRequestSchema)
    .output(UpdateRegexPatternSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
