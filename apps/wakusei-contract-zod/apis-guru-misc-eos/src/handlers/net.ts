import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postNetConnect = os.postNetConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNetConnections = os.postNetConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNetDisconnect = os.postNetDisconnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNetStatus = os.postNetStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
