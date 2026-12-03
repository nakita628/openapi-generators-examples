import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateCreatedArtifactRequestSchema,
  AssociateCreatedArtifactResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubAssociateCreatedArtifactRouter = t.router({
  postXAmzTargetAWSMigrationHubAssociateCreatedArtifact: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateCreatedArtifactRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateCreatedArtifactResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
