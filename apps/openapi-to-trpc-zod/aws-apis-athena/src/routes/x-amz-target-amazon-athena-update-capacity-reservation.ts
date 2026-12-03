import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateCapacityReservationInputSchema,
  UpdateCapacityReservationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateCapacityReservationRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateCapacityReservation: t.procedure
    .input(UpdateCapacityReservationInputSchema)
    .output(UpdateCapacityReservationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
