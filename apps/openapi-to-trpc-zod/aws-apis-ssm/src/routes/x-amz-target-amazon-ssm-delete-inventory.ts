import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteInventoryRequestSchema, DeleteInventoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteInventoryRouter = t.router({
  postXAmzTargetAmazonSSMDeleteInventory: t.procedure
    .input(DeleteInventoryRequestSchema)
    .output(DeleteInventoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
