import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFleetInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteFleetRouter = t.router({
  postXAmzTargetGameLiftDeleteFleet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFleetInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
