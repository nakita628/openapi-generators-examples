import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRoomRequestSchema, DeleteRoomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteRoom: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRoomRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
