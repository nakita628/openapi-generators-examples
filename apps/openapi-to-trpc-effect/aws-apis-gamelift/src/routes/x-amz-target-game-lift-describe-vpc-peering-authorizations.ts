import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeVpcPeeringAuthorizationsInputSchema,
  DescribeVpcPeeringAuthorizationsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeVpcPeeringAuthorizationsRouter = t.router({
  postXAmzTargetGameLiftDescribeVpcPeeringAuthorizations: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeVpcPeeringAuthorizationsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeVpcPeeringAuthorizationsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
