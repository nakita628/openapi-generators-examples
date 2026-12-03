import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeMatchmakingInputSchema, DescribeMatchmakingOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeMatchmakingRouter = t.router({
  postXAmzTargetGameLiftDescribeMatchmaking: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeMatchmakingInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeMatchmakingOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
