import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWorkteamRequestSchema, CreateWorkteamResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateWorkteamRouter = t.router({
  postXAmzTargetSageMakerCreateWorkteam: t.procedure
    .input(CreateWorkteamRequestSchema)
    .output(CreateWorkteamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
