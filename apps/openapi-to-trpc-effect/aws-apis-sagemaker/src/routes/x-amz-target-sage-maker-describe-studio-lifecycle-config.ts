import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeStudioLifecycleConfigRequestSchema,
  DescribeStudioLifecycleConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeStudioLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerDescribeStudioLifecycleConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStudioLifecycleConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeStudioLifecycleConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
