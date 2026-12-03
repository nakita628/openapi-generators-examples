import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFleetLocationCapacityInputSchema,
  DescribeFleetLocationCapacityOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetLocationCapacityRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetLocationCapacity: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFleetLocationCapacityInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeFleetLocationCapacityOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
