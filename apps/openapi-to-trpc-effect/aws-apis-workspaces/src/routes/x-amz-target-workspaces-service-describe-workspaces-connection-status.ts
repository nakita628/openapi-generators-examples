import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeWorkspacesConnectionStatusRequestSchema,
  DescribeWorkspacesConnectionStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWorkspacesConnectionStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeWorkspacesConnectionStatusResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
