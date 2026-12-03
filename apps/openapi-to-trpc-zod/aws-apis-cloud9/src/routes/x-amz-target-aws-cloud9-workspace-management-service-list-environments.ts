import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListEnvironmentsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListEnvironmentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
