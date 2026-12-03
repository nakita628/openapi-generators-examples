import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFqdnConnections = os.getFqdnConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFqdnConnections = os.postFqdnConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFqdnConnectionsId = os.getFqdnConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFqdnConnectionsId = os.deleteFqdnConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFqdnConnectionsId = os.patchFqdnConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
