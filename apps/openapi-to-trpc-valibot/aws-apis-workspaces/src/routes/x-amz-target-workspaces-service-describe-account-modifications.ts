import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAccountModificationsRequestSchema,
  DescribeAccountModificationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeAccountModificationsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeAccountModifications: t.procedure
    .input(DescribeAccountModificationsRequestSchema)
    .output(DescribeAccountModificationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
