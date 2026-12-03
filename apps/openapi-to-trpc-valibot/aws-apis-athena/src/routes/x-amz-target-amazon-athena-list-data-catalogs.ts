import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDataCatalogsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListDataCatalogsRouter = t.router({
  postXAmzTargetAmazonAthenaListDataCatalogs: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListDataCatalogsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
