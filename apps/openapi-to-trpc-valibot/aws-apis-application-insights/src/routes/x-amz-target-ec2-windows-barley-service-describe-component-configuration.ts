import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeComponentConfigurationRequestSchema,
  DescribeComponentConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfiguration: t.procedure
    .input(DescribeComponentConfigurationRequestSchema)
    .output(DescribeComponentConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
