import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDatasetGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListDatasetGroupsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListDatasetGroups: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListDatasetGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
