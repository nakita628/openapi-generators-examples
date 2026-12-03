import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TerminateAppRequestSchema, TerminateAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024TerminateAppRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024TerminateApp: t.procedure
    .input(Schema.toStandardSchemaV1(TerminateAppRequestSchema))
    .output(Schema.toStandardSchemaV1(TerminateAppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
