import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCapacityReservationInputSchema,
  CreateCapacityReservationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreateCapacityReservationRouter = t.router({
  postXAmzTargetAmazonAthenaCreateCapacityReservation: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCapacityReservationInputSchema))
    .output(Schema.toStandardSchemaV1(CreateCapacityReservationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
