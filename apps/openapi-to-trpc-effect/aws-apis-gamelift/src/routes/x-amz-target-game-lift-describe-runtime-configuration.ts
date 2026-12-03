import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeRuntimeConfigurationInputSchema,
  DescribeRuntimeConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeRuntimeConfigurationRouter = t.router({
  postXAmzTargetGameLiftDescribeRuntimeConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRuntimeConfigurationInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeRuntimeConfigurationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
