import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateDiscoveredResourceRequestSchema,
  DisassociateDiscoveredResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubDisassociateDiscoveredResourceRouter = t.router({
  postXAmzTargetAWSMigrationHubDisassociateDiscoveredResource: t.procedure
    .input(DisassociateDiscoveredResourceRequestSchema)
    .output(DisassociateDiscoveredResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
