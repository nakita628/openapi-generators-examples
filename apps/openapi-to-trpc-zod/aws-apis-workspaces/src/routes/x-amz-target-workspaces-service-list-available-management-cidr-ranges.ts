import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListAvailableManagementCidrRangesRequestSchema,
  ListAvailableManagementCidrRangesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceListAvailableManagementCidrRangesRouter = t.router({
  postXAmzTargetWorkspacesServiceListAvailableManagementCidrRanges: t.procedure
    .input(ListAvailableManagementCidrRangesRequestSchema)
    .output(ListAvailableManagementCidrRangesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
