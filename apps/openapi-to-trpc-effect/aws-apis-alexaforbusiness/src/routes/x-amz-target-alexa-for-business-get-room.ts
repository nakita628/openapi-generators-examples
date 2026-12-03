import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRoomRequestSchema, GetRoomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessGetRoom: t.procedure
    .input(Schema.toStandardSchemaV1(GetRoomRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
