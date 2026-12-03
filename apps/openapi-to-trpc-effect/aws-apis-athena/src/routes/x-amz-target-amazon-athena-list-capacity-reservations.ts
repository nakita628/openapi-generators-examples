import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListCapacityReservationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListCapacityReservationsRouter = t.router({
  postXAmzTargetAmazonAthenaListCapacityReservations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCapacityReservationsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
