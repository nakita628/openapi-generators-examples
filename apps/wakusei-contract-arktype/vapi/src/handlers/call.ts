import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCall = os.getCall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCall = os.postCall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCallId = os.getCallId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCallId = os.deleteCallId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCallId = os.patchCallId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCallIdMonoRecording = os.getCallIdMonoRecording.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCallIdStereoRecording = os.getCallIdStereoRecording.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCallIdVideoRecording = os.getCallIdVideoRecording.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCallIdCustomerRecording = os.getCallIdCustomerRecording.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCallIdAssistantRecording = os.getCallIdAssistantRecording.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCallIdPcap = os.getCallIdPcap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCallIdCallLogs = os.getCallIdCallLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
