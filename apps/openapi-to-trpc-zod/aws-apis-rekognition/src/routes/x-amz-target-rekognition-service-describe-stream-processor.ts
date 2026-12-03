import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeStreamProcessorRequestSchema,
  DescribeStreamProcessorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDescribeStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceDescribeStreamProcessor: t.procedure
    .input(DescribeStreamProcessorRequestSchema)
    .output(DescribeStreamProcessorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
