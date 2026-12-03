import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFleetLocationUtilizationInputSchema,
  DescribeFleetLocationUtilizationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetLocationUtilizationRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetLocationUtilization: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFleetLocationUtilizationInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeFleetLocationUtilizationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
