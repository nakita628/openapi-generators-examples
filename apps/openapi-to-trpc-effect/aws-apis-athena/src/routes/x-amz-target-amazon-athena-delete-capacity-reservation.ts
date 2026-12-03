import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteCapacityReservationInputSchema,
  DeleteCapacityReservationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeleteCapacityReservationRouter = t.router({
  postXAmzTargetAmazonAthenaDeleteCapacityReservation: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCapacityReservationInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteCapacityReservationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
