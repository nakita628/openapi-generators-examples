import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateOpsItemRequestSchema, UpdateOpsItemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateOpsItemRouter = t.router({
  postXAmzTargetAmazonSSMUpdateOpsItem: t.procedure
    .input(UpdateOpsItemRequestSchema)
    .output(UpdateOpsItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
