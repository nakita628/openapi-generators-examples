import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListEngineVersionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListEngineVersionsRouter = t.router({
  postXAmzTargetAmazonAthenaListEngineVersions: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListEngineVersionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
