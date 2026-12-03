import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeConfigurationRecordersRequestSchema,
  DescribeConfigurationRecordersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigurationRecordersRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigurationRecorders: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConfigurationRecordersRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeConfigurationRecordersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
