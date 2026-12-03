import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelCapacityReservationInputSchema,
  CancelCapacityReservationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCancelCapacityReservationRouter = t.router({
  postXAmzTargetAmazonAthenaCancelCapacityReservation: t.procedure
    .input(Schema.toStandardSchemaV1(CancelCapacityReservationInputSchema))
    .output(Schema.toStandardSchemaV1(CancelCapacityReservationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
