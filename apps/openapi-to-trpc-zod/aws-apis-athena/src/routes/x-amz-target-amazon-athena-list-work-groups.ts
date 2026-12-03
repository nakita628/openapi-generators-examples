import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWorkGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListWorkGroupsRouter = t.router({
  postXAmzTargetAmazonAthenaListWorkGroups: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListWorkGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
