import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeLanguageModelRequestSchema,
  DescribeLanguageModelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDescribeLanguageModelRouter = t.router({
  postXAmzTargetTranscribeDescribeLanguageModel: t.procedure
    .input(DescribeLanguageModelRequestSchema)
    .output(DescribeLanguageModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
