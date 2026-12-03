import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutInventoryRequestSchema, PutInventoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMPutInventoryRouter = t.router({
  postXAmzTargetAmazonSSMPutInventory: t.procedure
    .input(Schema.toStandardSchemaV1(PutInventoryRequestSchema))
    .output(Schema.toStandardSchemaV1(PutInventoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
