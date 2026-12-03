import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SyncResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncResourceTypeResource: t.procedure
    .input(
      v.object({
        resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
        resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    )
    .output(SyncResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
