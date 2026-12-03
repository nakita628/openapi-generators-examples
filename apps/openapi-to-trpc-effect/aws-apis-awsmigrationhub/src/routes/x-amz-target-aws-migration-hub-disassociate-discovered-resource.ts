import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateDiscoveredResourceRequestSchema,
  DisassociateDiscoveredResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubDisassociateDiscoveredResourceRouter = t.router({
  postXAmzTargetAWSMigrationHubDisassociateDiscoveredResource: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateDiscoveredResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateDiscoveredResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
