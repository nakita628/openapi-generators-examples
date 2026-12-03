import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LaunchAppRequestSchema, LaunchAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024LaunchAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024LaunchApp: t.procedure
    .input(Schema.toStandardSchemaV1(LaunchAppRequestSchema))
    .output(Schema.toStandardSchemaV1(LaunchAppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
