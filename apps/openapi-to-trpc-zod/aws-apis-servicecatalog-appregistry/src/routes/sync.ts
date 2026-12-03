import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SyncResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncResourceTypeResource: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
        resource: z.string().regex(/\S+/).min(1).max(256),
      }),
    )
    .output(SyncResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
