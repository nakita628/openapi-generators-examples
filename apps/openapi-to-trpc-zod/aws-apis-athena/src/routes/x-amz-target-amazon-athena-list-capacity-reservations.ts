import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCapacityReservationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListCapacityReservationsRouter = t.router({
  postXAmzTargetAmazonAthenaListCapacityReservations: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCapacityReservationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
