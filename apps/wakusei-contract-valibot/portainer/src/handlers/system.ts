import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSystemInfo = os.getSystemInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemNodes = os.getSystemNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemStatus = os.getSystemStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemUpgrade = os.postSystemUpgrade.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemVersion = os.getSystemVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
