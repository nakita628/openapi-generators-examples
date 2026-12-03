import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeUsersRequestSchema, DescribeUsersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeUsersRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeUsers: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUsersRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUsersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
