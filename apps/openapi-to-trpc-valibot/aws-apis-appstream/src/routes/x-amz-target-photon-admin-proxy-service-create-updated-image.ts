import { initTRPC, TRPCError } from '@trpc/server'
import { CreateUpdatedImageRequestSchema, CreateUpdatedImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateUpdatedImageRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateUpdatedImage: t.procedure
    .input(CreateUpdatedImageRequestSchema)
    .output(CreateUpdatedImageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
