import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCapacityReservationInputSchema,
  CreateCapacityReservationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreateCapacityReservationRouter = t.router({
  postXAmzTargetAmazonAthenaCreateCapacityReservation: t.procedure
    .input(CreateCapacityReservationInputSchema)
    .output(CreateCapacityReservationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
