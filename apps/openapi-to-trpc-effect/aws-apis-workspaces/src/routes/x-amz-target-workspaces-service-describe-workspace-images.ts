import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeWorkspaceImagesRequestSchema,
  DescribeWorkspaceImagesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceImagesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceImages: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWorkspaceImagesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeWorkspaceImagesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
