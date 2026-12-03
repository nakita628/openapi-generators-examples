import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListEnvironmentsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListEnvironmentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
