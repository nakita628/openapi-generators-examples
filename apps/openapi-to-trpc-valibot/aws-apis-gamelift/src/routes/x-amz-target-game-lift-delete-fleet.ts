import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFleetInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteFleetRouter = t.router({
  postXAmzTargetGameLiftDeleteFleet: t.procedure.input(DeleteFleetInputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
