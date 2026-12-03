import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateOpsItemRelatedItemRequestSchema,
  AssociateOpsItemRelatedItemResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMAssociateOpsItemRelatedItemRouter = t.router({
  postXAmzTargetAmazonSSMAssociateOpsItemRelatedItem: t.procedure
    .input(AssociateOpsItemRelatedItemRequestSchema)
    .output(AssociateOpsItemRelatedItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
