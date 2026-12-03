import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAppsRequestSchema, ListAppsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024ListAppsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024ListApps: t.procedure
    .input(Schema.toStandardSchemaV1(ListAppsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListAppsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
