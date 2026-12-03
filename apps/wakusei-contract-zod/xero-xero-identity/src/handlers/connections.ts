import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnections = os.getConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConnectionsId = os.deleteConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
