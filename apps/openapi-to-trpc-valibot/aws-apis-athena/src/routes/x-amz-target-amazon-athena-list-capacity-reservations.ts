import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCapacityReservationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListCapacityReservationsRouter = t.router({
  postXAmzTargetAmazonAthenaListCapacityReservations: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListCapacityReservationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
