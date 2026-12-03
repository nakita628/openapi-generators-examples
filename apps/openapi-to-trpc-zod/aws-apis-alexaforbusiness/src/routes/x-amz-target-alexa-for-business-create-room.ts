import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRoomRequestSchema, CreateRoomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateRoom: t.procedure
    .input(CreateRoomRequestSchema)
    .output(CreateRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
