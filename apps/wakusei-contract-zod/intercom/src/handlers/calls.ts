import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCalls = os.getCalls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCallsCallId = os.getCallsCallId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCallsCallIdRecording = os.getCallsCallIdRecording.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCallsIdTranscript = os.getCallsIdTranscript.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCallsSearch = os.postCallsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
