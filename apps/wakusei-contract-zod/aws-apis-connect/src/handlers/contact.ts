import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postContactCreateParticipant = os.postContactCreateParticipant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContactAttributesInstanceIdInitialContactId =
  os.getContactAttributesInstanceIdInitialContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactReferencesInstanceIdContactIdReferenceTypes =
  os.getContactReferencesInstanceIdContactIdReferenceTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactMonitor = os.postContactMonitor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactResumeRecording = os.postContactResumeRecording.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putContactChat = os.putContactChat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactStartRecording = os.postContactStartRecording.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postContactStartStreaming = os.postContactStartStreaming.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putContactOutboundVoice = os.putContactOutboundVoice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putContactTask = os.putContactTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactStop = os.postContactStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactStopRecording = os.postContactStopRecording.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactStopStreaming = os.postContactStopStreaming.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactSuspendRecording = os.postContactSuspendRecording.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postContactTransfer = os.postContactTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactAttributes = os.postContactAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactSchedule = os.postContactSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putContactParticipantRoleConfigInstanceIdContactId =
  os.putContactParticipantRoleConfigInstanceIdContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
