import { initTRPC, TRPCError } from '@trpc/server'
import { ResolveRoomRequestSchema, ResolveRoomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessResolveRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessResolveRoom: t.procedure
    .input(ResolveRoomRequestSchema)
    .output(ResolveRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
