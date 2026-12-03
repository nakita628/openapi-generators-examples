import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeApplicationsRequestSchema, DescribeApplicationsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeApplicationsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeApplications: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeApplicationsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeApplicationsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
