import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDirectoryConfigRequestSchema,
  UpdateDirectoryConfigResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfig: t.procedure
    .input(UpdateDirectoryConfigRequestSchema)
    .output(UpdateDirectoryConfigResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
