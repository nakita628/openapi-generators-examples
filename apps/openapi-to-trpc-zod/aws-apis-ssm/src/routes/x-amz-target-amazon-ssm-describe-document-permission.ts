import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDocumentPermissionRequestSchema,
  DescribeDocumentPermissionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeDocumentPermissionRouter = t.router({
  postXAmzTargetAmazonSSMDescribeDocumentPermission: t.procedure
    .input(DescribeDocumentPermissionRequestSchema)
    .output(DescribeDocumentPermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
