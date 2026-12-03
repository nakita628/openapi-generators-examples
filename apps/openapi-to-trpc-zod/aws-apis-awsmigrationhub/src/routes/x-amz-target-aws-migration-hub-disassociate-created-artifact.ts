import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateCreatedArtifactRequestSchema,
  DisassociateCreatedArtifactResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubDisassociateCreatedArtifactRouter = t.router({
  postXAmzTargetAWSMigrationHubDisassociateCreatedArtifact: t.procedure
    .input(DisassociateCreatedArtifactRequestSchema)
    .output(DisassociateCreatedArtifactResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
