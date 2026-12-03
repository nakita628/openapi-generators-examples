import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeWorkteamRequestSchema, DescribeWorkteamResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeWorkteamRouter = t.router({
  postXAmzTargetSageMakerDescribeWorkteam: t.procedure
    .input(DescribeWorkteamRequestSchema)
    .output(DescribeWorkteamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
