import { initTRPC, TRPCError } from '@trpc/server'
import { CreateOpsItemRequestSchema, CreateOpsItemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateOpsItemRouter = t.router({
  postXAmzTargetAmazonSSMCreateOpsItem: t.procedure
    .input(CreateOpsItemRequestSchema)
    .output(CreateOpsItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
