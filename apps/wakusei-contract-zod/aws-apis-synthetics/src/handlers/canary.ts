import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCanary = os.postCanary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCanaryName = os.getCanaryName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCanaryName = os.deleteCanaryName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCanaryName = os.patchCanaryName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCanaryNameRuns = os.postCanaryNameRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCanaryNameStart = os.postCanaryNameStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCanaryNameStop = os.postCanaryNameStop.handler(async ({ input }) => { throw new Error('Not implemented') })
