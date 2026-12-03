import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeImageBuildersRequestSchema,
  DescribeImageBuildersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeImageBuildersRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeImageBuilders: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeImageBuildersRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeImageBuildersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
