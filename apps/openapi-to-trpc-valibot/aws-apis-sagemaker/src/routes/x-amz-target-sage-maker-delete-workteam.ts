import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWorkteamRequestSchema, DeleteWorkteamResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteWorkteamRouter = t.router({
  postXAmzTargetSageMakerDeleteWorkteam: t.procedure
    .input(DeleteWorkteamRequestSchema)
    .output(DeleteWorkteamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
