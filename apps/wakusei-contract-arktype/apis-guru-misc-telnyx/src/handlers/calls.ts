import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCalls = os.postCalls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCallsCallControlId = os.getCallsCallControlId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsAnswer = os.postCallsCallControlIdActionsAnswer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallsCallControlIdActionsBridge = os.postCallsCallControlIdActionsBridge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallsCallControlIdActionsEnqueue = os.postCallsCallControlIdActionsEnqueue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallsCallControlIdActionsForkStart =
  os.postCallsCallControlIdActionsForkStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsForkStop =
  os.postCallsCallControlIdActionsForkStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsGatherStop =
  os.postCallsCallControlIdActionsGatherStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsGatherUsingAudio =
  os.postCallsCallControlIdActionsGatherUsingAudio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsGatherUsingSpeak =
  os.postCallsCallControlIdActionsGatherUsingSpeak.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsHangup = os.postCallsCallControlIdActionsHangup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallsCallControlIdActionsLeaveQueue =
  os.postCallsCallControlIdActionsLeaveQueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsPlaybackStart =
  os.postCallsCallControlIdActionsPlaybackStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsPlaybackStop =
  os.postCallsCallControlIdActionsPlaybackStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsRecordPause =
  os.postCallsCallControlIdActionsRecordPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsRecordResume =
  os.postCallsCallControlIdActionsRecordResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsRecordStart =
  os.postCallsCallControlIdActionsRecordStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsRecordStop =
  os.postCallsCallControlIdActionsRecordStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsRefer = os.postCallsCallControlIdActionsRefer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallsCallControlIdActionsReject = os.postCallsCallControlIdActionsReject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallsCallControlIdActionsSendDtmf =
  os.postCallsCallControlIdActionsSendDtmf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsSpeak = os.postCallsCallControlIdActionsSpeak.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCallsCallControlIdActionsTranscriptionStart =
  os.postCallsCallControlIdActionsTranscriptionStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsTranscriptionStop =
  os.postCallsCallControlIdActionsTranscriptionStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsCallControlIdActionsTransfer =
  os.postCallsCallControlIdActionsTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
