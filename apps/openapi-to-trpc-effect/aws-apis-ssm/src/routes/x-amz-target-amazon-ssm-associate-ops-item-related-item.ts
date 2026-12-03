import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateOpsItemRelatedItemRequestSchema,
  AssociateOpsItemRelatedItemResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMAssociateOpsItemRelatedItemRouter = t.router({
  postXAmzTargetAmazonSSMAssociateOpsItemRelatedItem: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateOpsItemRelatedItemRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateOpsItemRelatedItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
