import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDataCatalogsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListDataCatalogsRouter = t.router({
  postXAmzTargetAmazonAthenaListDataCatalogs: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListDataCatalogsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
