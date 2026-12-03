import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBuildsBuildId = os.getBuildsBuildId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBuildsBuildIdLog = os.postBuildsBuildIdLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBuildsBuildIdStart = os.postBuildsBuildIdStart.handler(async ({ input }) => { throw new Error('Not implemented') })
