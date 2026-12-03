import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeClientBrandingRequestSchema,
  DescribeClientBrandingResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeClientBrandingRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeClientBranding: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeClientBrandingRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeClientBrandingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
