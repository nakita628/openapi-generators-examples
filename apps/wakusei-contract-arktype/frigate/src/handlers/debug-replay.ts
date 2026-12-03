import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDebugReplayStart = os.postDebugReplayStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDebugReplayStartFromExport = os.postDebugReplayStartFromExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDebugReplayStatus = os.getDebugReplayStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDebugReplayStop = os.postDebugReplayStop.handler(async ({ input }) => { throw new Error('Not implemented') })
