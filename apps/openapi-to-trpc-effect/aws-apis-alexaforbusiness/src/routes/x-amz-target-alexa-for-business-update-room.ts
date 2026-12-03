import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRoomRequestSchema, UpdateRoomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateRoom: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRoomRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
