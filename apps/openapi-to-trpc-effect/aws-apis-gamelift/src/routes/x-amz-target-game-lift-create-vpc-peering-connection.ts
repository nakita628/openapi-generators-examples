import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateVpcPeeringConnectionInputSchema,
  CreateVpcPeeringConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateVpcPeeringConnectionRouter = t.router({
  postXAmzTargetGameLiftCreateVpcPeeringConnection: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVpcPeeringConnectionInputSchema))
    .output(Schema.toStandardSchemaV1(CreateVpcPeeringConnectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
