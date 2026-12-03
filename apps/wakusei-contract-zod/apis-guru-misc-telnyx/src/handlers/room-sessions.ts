import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoomSessions = os.getRoomSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoomSessionsRoomSessionId = os.getRoomSessionsRoomSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRoomSessionsRoomSessionIdParticipants =
  os.getRoomSessionsRoomSessionIdParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
