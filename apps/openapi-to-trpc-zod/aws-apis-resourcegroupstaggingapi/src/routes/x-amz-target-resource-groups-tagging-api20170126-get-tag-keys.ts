import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTagKeysOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeys: t.procedure
    .input(z.object({ PaginationToken: z.string().exactOptional() }))
    .output(GetTagKeysOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
