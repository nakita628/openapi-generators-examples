import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateOpsItemRelatedItemRequestSchema,
  DisassociateOpsItemRelatedItemResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDisassociateOpsItemRelatedItemRouter = t.router({
  postXAmzTargetAmazonSSMDisassociateOpsItemRelatedItem: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateOpsItemRelatedItemRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateOpsItemRelatedItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
