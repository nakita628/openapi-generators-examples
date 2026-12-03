import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAccountModificationsRequestSchema,
  DescribeAccountModificationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeAccountModificationsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeAccountModifications: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAccountModificationsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAccountModificationsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
