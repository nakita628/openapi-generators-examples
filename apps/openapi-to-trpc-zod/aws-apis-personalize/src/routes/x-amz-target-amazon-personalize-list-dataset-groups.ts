import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDatasetGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListDatasetGroupsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListDatasetGroups: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListDatasetGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
