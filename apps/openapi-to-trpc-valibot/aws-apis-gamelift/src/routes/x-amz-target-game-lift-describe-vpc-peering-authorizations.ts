import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeVpcPeeringAuthorizationsInputSchema,
  DescribeVpcPeeringAuthorizationsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeVpcPeeringAuthorizationsRouter = t.router({
  postXAmzTargetGameLiftDescribeVpcPeeringAuthorizations: t.procedure
    .input(DescribeVpcPeeringAuthorizationsInputSchema)
    .output(DescribeVpcPeeringAuthorizationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
