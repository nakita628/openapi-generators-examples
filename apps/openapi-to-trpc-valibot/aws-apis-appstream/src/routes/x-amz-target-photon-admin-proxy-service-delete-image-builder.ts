import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteImageBuilderRequestSchema, DeleteImageBuilderResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteImageBuilderRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteImageBuilder: t.procedure
    .input(DeleteImageBuilderRequestSchema)
    .output(DeleteImageBuilderResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
