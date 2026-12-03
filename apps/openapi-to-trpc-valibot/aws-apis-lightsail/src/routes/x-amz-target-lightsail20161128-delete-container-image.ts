import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteContainerImageRequestSchema, DeleteContainerImageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteContainerImageRouter = t.router({
  postXAmzTargetLightsail20161128DeleteContainerImage: t.procedure
    .input(DeleteContainerImageRequestSchema)
    .output(DeleteContainerImageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
