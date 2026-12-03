import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLanguageModelRequestSchema,
  DescribeLanguageModelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDescribeLanguageModelRouter = t.router({
  postXAmzTargetTranscribeDescribeLanguageModel: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLanguageModelRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLanguageModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
