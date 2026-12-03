import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeScriptInputSchema, DescribeScriptOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeScriptRouter = t.router({
  postXAmzTargetGameLiftDescribeScript: t.procedure
    .input(DescribeScriptInputSchema)
    .output(DescribeScriptOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
