import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteInventoryRequestSchema, DeleteInventoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteInventoryRouter = t.router({
  postXAmzTargetAmazonSSMDeleteInventory: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteInventoryRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteInventoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
