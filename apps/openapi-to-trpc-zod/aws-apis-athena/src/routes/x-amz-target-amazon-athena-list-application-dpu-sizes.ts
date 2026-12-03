import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListApplicationDPUSizesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListApplicationDPUSizesRouter = t.router({
  postXAmzTargetAmazonAthenaListApplicationDPUSizes: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListApplicationDPUSizesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
