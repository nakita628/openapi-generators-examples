import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateVpcPeeringAuthorizationInputSchema,
  CreateVpcPeeringAuthorizationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateVpcPeeringAuthorizationRouter = t.router({
  postXAmzTargetGameLiftCreateVpcPeeringAuthorization: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVpcPeeringAuthorizationInputSchema))
    .output(Schema.toStandardSchemaV1(CreateVpcPeeringAuthorizationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
