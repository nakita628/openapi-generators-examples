import { initTRPC, TRPCError } from '@trpc/server'
import { PutInventoryRequestSchema, PutInventoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMPutInventoryRouter = t.router({
  postXAmzTargetAmazonSSMPutInventory: t.procedure
    .input(PutInventoryRequestSchema)
    .output(PutInventoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
