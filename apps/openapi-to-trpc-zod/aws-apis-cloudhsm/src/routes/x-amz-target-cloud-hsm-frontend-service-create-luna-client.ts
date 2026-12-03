import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLunaClientRequestSchema, CreateLunaClientResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceCreateLunaClientRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceCreateLunaClient: t.procedure
    .input(CreateLunaClientRequestSchema)
    .output(CreateLunaClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
