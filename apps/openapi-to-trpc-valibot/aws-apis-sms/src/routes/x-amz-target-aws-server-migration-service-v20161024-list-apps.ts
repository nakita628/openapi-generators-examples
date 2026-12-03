import { initTRPC, TRPCError } from '@trpc/server'
import { ListAppsRequestSchema, ListAppsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024ListAppsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024ListApps: t.procedure
    .input(ListAppsRequestSchema)
    .output(ListAppsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
