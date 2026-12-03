import { initTRPC, TRPCError } from '@trpc/server'
import { GetOpsItemRequestSchema, GetOpsItemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetOpsItemRouter = t.router({
  postXAmzTargetAmazonSSMGetOpsItem: t.procedure
    .input(GetOpsItemRequestSchema)
    .output(GetOpsItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
