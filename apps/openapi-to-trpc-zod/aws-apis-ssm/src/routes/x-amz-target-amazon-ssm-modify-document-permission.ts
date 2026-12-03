import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyDocumentPermissionRequestSchema,
  ModifyDocumentPermissionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMModifyDocumentPermissionRouter = t.router({
  postXAmzTargetAmazonSSMModifyDocumentPermission: t.procedure
    .input(ModifyDocumentPermissionRequestSchema)
    .output(ModifyDocumentPermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
