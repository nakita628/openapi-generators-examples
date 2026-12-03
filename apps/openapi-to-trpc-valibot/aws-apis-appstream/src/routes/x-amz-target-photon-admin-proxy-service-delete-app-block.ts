import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAppBlockRequestSchema, DeleteAppBlockResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteAppBlockRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteAppBlock: t.procedure
    .input(DeleteAppBlockRequestSchema)
    .output(DeleteAppBlockResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
