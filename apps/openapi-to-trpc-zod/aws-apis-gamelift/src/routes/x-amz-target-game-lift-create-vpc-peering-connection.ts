import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateVpcPeeringConnectionInputSchema,
  CreateVpcPeeringConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateVpcPeeringConnectionRouter = t.router({
  postXAmzTargetGameLiftCreateVpcPeeringConnection: t.procedure
    .input(CreateVpcPeeringConnectionInputSchema)
    .output(CreateVpcPeeringConnectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
