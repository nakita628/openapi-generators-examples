import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeRuntimeConfigurationInputSchema,
  DescribeRuntimeConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeRuntimeConfigurationRouter = t.router({
  postXAmzTargetGameLiftDescribeRuntimeConfiguration: t.procedure
    .input(DescribeRuntimeConfigurationInputSchema)
    .output(DescribeRuntimeConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
