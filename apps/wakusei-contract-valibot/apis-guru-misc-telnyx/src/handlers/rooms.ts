import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRooms = os.getRooms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRooms = os.postRooms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoomsRoomId = os.getRoomsRoomId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRoomsRoomId = os.deleteRoomsRoomId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoomsRoomIdActionsGenerateJoinClientToken =
  os.postRoomsRoomIdActionsGenerateJoinClientToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoomsRoomIdActionsRefreshClientToken =
  os.postRoomsRoomIdActionsRefreshClientToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoomsRoomIdSessions = os.getRoomsRoomIdSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
