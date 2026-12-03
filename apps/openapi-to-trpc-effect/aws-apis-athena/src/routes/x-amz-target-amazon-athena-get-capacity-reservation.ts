import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCapacityReservationInputSchema,
  GetCapacityReservationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetCapacityReservationRouter = t.router({
  postXAmzTargetAmazonAthenaGetCapacityReservation: t.procedure
    .input(Schema.toStandardSchemaV1(GetCapacityReservationInputSchema))
    .output(Schema.toStandardSchemaV1(GetCapacityReservationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
