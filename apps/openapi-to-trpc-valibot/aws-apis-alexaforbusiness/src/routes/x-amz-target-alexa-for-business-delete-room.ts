import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRoomRequestSchema, DeleteRoomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteRoom: t.procedure
    .input(DeleteRoomRequestSchema)
    .output(DeleteRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
