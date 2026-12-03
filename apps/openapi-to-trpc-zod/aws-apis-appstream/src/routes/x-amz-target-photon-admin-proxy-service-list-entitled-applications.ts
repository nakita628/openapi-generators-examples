import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListEntitledApplicationsRequestSchema,
  ListEntitledApplicationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceListEntitledApplicationsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceListEntitledApplications: t.procedure
    .input(ListEntitledApplicationsRequestSchema)
    .output(ListEntitledApplicationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
