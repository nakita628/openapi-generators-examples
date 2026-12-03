import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSessionsRequestSchema, DescribeSessionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeSessionsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeSessions: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSessionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSessionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
