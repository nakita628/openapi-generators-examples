import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeConfigurationsRequestSchema,
  DescribeConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConfigurationsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
