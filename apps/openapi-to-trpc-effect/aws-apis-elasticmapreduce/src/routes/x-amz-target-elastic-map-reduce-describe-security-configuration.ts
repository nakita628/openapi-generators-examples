import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSecurityConfigurationInputSchema,
  DescribeSecurityConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeSecurityConfigurationRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeSecurityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSecurityConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeSecurityConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
