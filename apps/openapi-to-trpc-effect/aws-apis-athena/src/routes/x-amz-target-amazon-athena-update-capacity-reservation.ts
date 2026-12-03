import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateCapacityReservationInputSchema,
  UpdateCapacityReservationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateCapacityReservationRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateCapacityReservation: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCapacityReservationInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateCapacityReservationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
