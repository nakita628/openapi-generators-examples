import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConferences = os.getConferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConferences = os.postConferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConferencesConferenceIdParticipants =
  os.getConferencesConferenceIdParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConferencesId = os.getConferencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConferencesIdActionsDialParticipant =
  os.postConferencesIdActionsDialParticipant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConferencesIdActionsHold = os.postConferencesIdActionsHold.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsJoin = os.postConferencesIdActionsJoin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsLeave = os.postConferencesIdActionsLeave.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsMute = os.postConferencesIdActionsMute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsPlay = os.postConferencesIdActionsPlay.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsRecordStart = os.postConferencesIdActionsRecordStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsRecordStop = os.postConferencesIdActionsRecordStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsSpeak = os.postConferencesIdActionsSpeak.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsStop = os.postConferencesIdActionsStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsUnhold = os.postConferencesIdActionsUnhold.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsUnmute = os.postConferencesIdActionsUnmute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConferencesIdActionsUpdate = os.postConferencesIdActionsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
