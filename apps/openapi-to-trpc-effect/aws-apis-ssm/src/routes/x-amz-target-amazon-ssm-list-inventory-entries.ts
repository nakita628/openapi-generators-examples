import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListInventoryEntriesRequestSchema, ListInventoryEntriesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListInventoryEntriesRouter = t.router({
  postXAmzTargetAmazonSSMListInventoryEntries: t.procedure
    .input(Schema.toStandardSchemaV1(ListInventoryEntriesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListInventoryEntriesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
