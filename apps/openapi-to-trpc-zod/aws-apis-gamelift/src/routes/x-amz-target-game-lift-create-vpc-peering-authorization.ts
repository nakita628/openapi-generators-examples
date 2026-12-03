import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateVpcPeeringAuthorizationInputSchema,
  CreateVpcPeeringAuthorizationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateVpcPeeringAuthorizationRouter = t.router({
  postXAmzTargetGameLiftCreateVpcPeeringAuthorization: t.procedure
    .input(CreateVpcPeeringAuthorizationInputSchema)
    .output(CreateVpcPeeringAuthorizationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
