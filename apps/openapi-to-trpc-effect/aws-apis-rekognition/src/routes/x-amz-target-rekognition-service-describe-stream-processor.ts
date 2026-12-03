import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeStreamProcessorRequestSchema,
  DescribeStreamProcessorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDescribeStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceDescribeStreamProcessor: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStreamProcessorRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeStreamProcessorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
