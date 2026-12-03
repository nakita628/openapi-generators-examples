import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteVpcPeeringAuthorizationInputSchema,
  DeleteVpcPeeringAuthorizationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteVpcPeeringAuthorizationRouter = t.router({
  postXAmzTargetGameLiftDeleteVpcPeeringAuthorization: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVpcPeeringAuthorizationInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteVpcPeeringAuthorizationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
