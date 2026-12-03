import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeConnectClientAddInsRequestSchema,
  DescribeConnectClientAddInsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeConnectClientAddInsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeConnectClientAddIns: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConnectClientAddInsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeConnectClientAddInsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
