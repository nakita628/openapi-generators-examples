import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateCreatedArtifactRequestSchema,
  DisassociateCreatedArtifactResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubDisassociateCreatedArtifactRouter = t.router({
  postXAmzTargetAWSMigrationHubDisassociateCreatedArtifact: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateCreatedArtifactRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateCreatedArtifactResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
