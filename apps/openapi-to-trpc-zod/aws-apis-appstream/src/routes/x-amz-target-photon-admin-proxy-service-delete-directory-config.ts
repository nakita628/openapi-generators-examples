import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteDirectoryConfigRequestSchema,
  DeleteDirectoryConfigResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfig: t.procedure
    .input(DeleteDirectoryConfigRequestSchema)
    .output(DeleteDirectoryConfigResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
