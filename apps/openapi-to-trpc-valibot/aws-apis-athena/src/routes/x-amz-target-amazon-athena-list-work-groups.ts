import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListWorkGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListWorkGroupsRouter = t.router({
  postXAmzTargetAmazonAthenaListWorkGroups: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListWorkGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
