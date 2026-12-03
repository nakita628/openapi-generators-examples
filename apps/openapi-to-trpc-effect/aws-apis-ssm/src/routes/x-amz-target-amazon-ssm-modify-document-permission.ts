import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyDocumentPermissionRequestSchema,
  ModifyDocumentPermissionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMModifyDocumentPermissionRouter = t.router({
  postXAmzTargetAmazonSSMModifyDocumentPermission: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyDocumentPermissionRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyDocumentPermissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
