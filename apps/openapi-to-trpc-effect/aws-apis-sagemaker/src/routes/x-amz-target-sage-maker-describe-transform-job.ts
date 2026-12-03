import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTransformJobRequestSchema,
  DescribeTransformJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeTransformJobRouter = t.router({
  postXAmzTargetSageMakerDescribeTransformJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTransformJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTransformJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
