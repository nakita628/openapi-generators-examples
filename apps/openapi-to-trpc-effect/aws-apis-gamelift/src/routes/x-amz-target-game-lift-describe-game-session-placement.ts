import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeGameSessionPlacementInputSchema,
  DescribeGameSessionPlacementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameSessionPlacementRouter = t.router({
  postXAmzTargetGameLiftDescribeGameSessionPlacement: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeGameSessionPlacementInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeGameSessionPlacementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
