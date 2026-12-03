import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListApplicationDPUSizesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListApplicationDPUSizesRouter = t.router({
  postXAmzTargetAmazonAthenaListApplicationDPUSizes: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListApplicationDPUSizesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
