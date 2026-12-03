import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteVpcPeeringConnectionInputSchema,
  DeleteVpcPeeringConnectionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteVpcPeeringConnectionRouter = t.router({
  postXAmzTargetGameLiftDeleteVpcPeeringConnection: t.procedure
    .input(DeleteVpcPeeringConnectionInputSchema)
    .output(DeleteVpcPeeringConnectionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
