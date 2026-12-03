import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListEntitledApplicationsRequestSchema,
  ListEntitledApplicationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceListEntitledApplicationsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceListEntitledApplications: t.procedure
    .input(Schema.toStandardSchemaV1(ListEntitledApplicationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListEntitledApplicationsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
