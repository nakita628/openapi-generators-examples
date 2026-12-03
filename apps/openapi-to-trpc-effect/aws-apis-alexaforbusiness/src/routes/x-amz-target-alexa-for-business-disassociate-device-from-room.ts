import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateDeviceFromRoomRequestSchema,
  DisassociateDeviceFromRoomResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDisassociateDeviceFromRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessDisassociateDeviceFromRoom: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateDeviceFromRoomRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateDeviceFromRoomResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
