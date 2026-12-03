import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDebugPprofAll = os.getDebugPprofAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDebugPprofAllocs = os.getDebugPprofAllocs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDebugPprofBlock = os.getDebugPprofBlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDebugPprofCmdline = os.getDebugPprofCmdline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDebugPprofGoroutine = os.getDebugPprofGoroutine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDebugPprofHeap = os.getDebugPprofHeap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDebugPprofMutex = os.getDebugPprofMutex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDebugPprofProfile = os.getDebugPprofProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDebugPprofThreadcreate = os.getDebugPprofThreadcreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDebugPprofTrace = os.getDebugPprofTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
