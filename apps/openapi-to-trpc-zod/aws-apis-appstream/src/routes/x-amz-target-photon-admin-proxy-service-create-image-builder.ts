import { initTRPC, TRPCError } from '@trpc/server'
import { CreateImageBuilderRequestSchema, CreateImageBuilderResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateImageBuilderRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateImageBuilder: t.procedure
    .input(CreateImageBuilderRequestSchema)
    .output(CreateImageBuilderResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
