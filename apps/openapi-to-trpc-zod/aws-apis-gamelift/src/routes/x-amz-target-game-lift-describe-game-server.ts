import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeGameServerInputSchema, DescribeGameServerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameServerRouter = t.router({
  postXAmzTargetGameLiftDescribeGameServer: t.procedure
    .input(DescribeGameServerInputSchema)
    .output(DescribeGameServerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
