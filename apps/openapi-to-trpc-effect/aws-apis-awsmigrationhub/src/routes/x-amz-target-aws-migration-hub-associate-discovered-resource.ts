import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateDiscoveredResourceRequestSchema,
  AssociateDiscoveredResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubAssociateDiscoveredResourceRouter = t.router({
  postXAmzTargetAWSMigrationHubAssociateDiscoveredResource: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateDiscoveredResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateDiscoveredResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
