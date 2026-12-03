import { initTRPC, TRPCError } from '@trpc/server'
import { ListInventoryEntriesRequestSchema, ListInventoryEntriesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListInventoryEntriesRouter = t.router({
  postXAmzTargetAmazonSSMListInventoryEntries: t.procedure
    .input(ListInventoryEntriesRequestSchema)
    .output(ListInventoryEntriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
