import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAppRequestSchema, CreateAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024CreateAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024CreateApp: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAppRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
