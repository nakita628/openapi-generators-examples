import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelCapacityReservationInputSchema,
  CancelCapacityReservationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCancelCapacityReservationRouter = t.router({
  postXAmzTargetAmazonAthenaCancelCapacityReservation: t.procedure
    .input(CancelCapacityReservationInputSchema)
    .output(CancelCapacityReservationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
