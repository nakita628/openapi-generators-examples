import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAppRequestSchema, UpdateAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024UpdateAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024UpdateApp: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAppRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
