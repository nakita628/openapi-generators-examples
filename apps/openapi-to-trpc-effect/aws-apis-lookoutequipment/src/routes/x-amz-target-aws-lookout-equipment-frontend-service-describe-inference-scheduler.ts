import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeInferenceSchedulerRequestSchema,
  DescribeInferenceSchedulerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerRouter =
  t.router({
    postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceScheduler: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeInferenceSchedulerRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeInferenceSchedulerResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
