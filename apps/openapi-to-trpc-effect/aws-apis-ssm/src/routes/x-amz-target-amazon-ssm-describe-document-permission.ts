import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDocumentPermissionRequestSchema,
  DescribeDocumentPermissionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeDocumentPermissionRouter = t.router({
  postXAmzTargetAmazonSSMDescribeDocumentPermission: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDocumentPermissionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDocumentPermissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
