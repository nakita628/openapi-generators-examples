import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeVpcPeeringConnectionsInputSchema,
  DescribeVpcPeeringConnectionsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeVpcPeeringConnectionsRouter = t.router({
  postXAmzTargetGameLiftDescribeVpcPeeringConnections: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeVpcPeeringConnectionsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeVpcPeeringConnectionsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
