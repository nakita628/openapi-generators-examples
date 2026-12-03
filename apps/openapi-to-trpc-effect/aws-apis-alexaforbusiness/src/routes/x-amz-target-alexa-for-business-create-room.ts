import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRoomRequestSchema, CreateRoomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateRoom: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRoomRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
