import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteVpcPeeringAuthorizationInputSchema,
  DeleteVpcPeeringAuthorizationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteVpcPeeringAuthorizationRouter = t.router({
  postXAmzTargetGameLiftDeleteVpcPeeringAuthorization: t.procedure
    .input(DeleteVpcPeeringAuthorizationInputSchema)
    .output(DeleteVpcPeeringAuthorizationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
