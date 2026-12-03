import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCapacityReservationInputSchema,
  GetCapacityReservationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetCapacityReservationRouter = t.router({
  postXAmzTargetAmazonAthenaGetCapacityReservation: t.procedure
    .input(GetCapacityReservationInputSchema)
    .output(GetCapacityReservationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
