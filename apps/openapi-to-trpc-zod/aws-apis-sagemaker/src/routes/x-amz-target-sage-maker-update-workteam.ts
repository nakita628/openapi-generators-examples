import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateWorkteamRequestSchema, UpdateWorkteamResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateWorkteamRouter = t.router({
  postXAmzTargetSageMakerUpdateWorkteam: t.procedure
    .input(UpdateWorkteamRequestSchema)
    .output(UpdateWorkteamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
