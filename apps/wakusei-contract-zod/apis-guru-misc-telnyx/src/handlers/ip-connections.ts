import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIpConnections = os.getIpConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIpConnections = os.postIpConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIpConnectionsId = os.getIpConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIpConnectionsId = os.deleteIpConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIpConnectionsId = os.patchIpConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
