import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeConfigurationRecorderStatusRequestSchema,
  DescribeConfigurationRecorderStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConfigurationRecorderStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeConfigurationRecorderStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
