import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetTagKeysOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeys: t.procedure
    .input(v.partial(v.object({ PaginationToken: v.string() })))
    .output(GetTagKeysOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
