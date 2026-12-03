import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeGameServerGroupInputSchema,
  DescribeGameServerGroupOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftDescribeGameServerGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeGameServerGroupInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeGameServerGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
