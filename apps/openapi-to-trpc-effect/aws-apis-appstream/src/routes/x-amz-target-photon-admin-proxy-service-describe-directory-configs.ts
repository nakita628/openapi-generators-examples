import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDirectoryConfigsRequestSchema,
  DescribeDirectoryConfigsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigs: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDirectoryConfigsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDirectoryConfigsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
