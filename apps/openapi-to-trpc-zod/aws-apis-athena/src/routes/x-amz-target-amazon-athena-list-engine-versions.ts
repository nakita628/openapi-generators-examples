import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListEngineVersionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListEngineVersionsRouter = t.router({
  postXAmzTargetAmazonAthenaListEngineVersions: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListEngineVersionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
