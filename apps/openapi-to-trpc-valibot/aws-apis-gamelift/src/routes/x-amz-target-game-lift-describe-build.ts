import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeBuildInputSchema, DescribeBuildOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeBuildRouter = t.router({
  postXAmzTargetGameLiftDescribeBuild: t.procedure
    .input(DescribeBuildInputSchema)
    .output(DescribeBuildOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
