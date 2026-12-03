import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeClientPropertiesRequestSchema,
  DescribeClientPropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeClientPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeClientProperties: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeClientPropertiesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeClientPropertiesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
