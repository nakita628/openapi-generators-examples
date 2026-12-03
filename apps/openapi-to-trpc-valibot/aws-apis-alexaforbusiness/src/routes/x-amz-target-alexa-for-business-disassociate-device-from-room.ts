import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateDeviceFromRoomRequestSchema,
  DisassociateDeviceFromRoomResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDisassociateDeviceFromRoomRouter = t.router({
  postXAmzTargetAlexaForBusinessDisassociateDeviceFromRoom: t.procedure
    .input(DisassociateDeviceFromRoomRequestSchema)
    .output(DisassociateDeviceFromRoomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
