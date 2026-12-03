import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteVpcPeeringConnectionInputSchema,
  DeleteVpcPeeringConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteVpcPeeringConnectionRouter = t.router({
  postXAmzTargetGameLiftDeleteVpcPeeringConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVpcPeeringConnectionInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteVpcPeeringConnectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
