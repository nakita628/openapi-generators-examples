import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEntityRecognizerRequestSchema,
  DescribeEntityRecognizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeEntityRecognizerRouter = t.router({
  postXAmzTargetComprehend20171127DescribeEntityRecognizer: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEntityRecognizerRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEntityRecognizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
