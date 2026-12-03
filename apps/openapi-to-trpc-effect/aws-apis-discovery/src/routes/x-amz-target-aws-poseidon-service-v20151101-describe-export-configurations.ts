import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeExportConfigurationsRequestSchema,
  DescribeExportConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExportConfigurationsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeExportConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
