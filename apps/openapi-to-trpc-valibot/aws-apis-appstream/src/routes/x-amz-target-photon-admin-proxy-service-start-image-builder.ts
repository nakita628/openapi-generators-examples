import { initTRPC, TRPCError } from '@trpc/server'
import { StartImageBuilderRequestSchema, StartImageBuilderResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceStartImageBuilderRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceStartImageBuilder: t.procedure
    .input(StartImageBuilderRequestSchema)
    .output(StartImageBuilderResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
