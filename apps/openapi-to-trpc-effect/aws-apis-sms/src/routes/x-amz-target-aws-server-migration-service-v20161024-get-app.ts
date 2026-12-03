import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAppRequestSchema, GetAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetApp: t.procedure
    .input(Schema.toStandardSchemaV1(GetAppRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
