import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateChangeSetRequestSchema, GenerateChangeSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSetRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSet: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateChangeSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateChangeSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
