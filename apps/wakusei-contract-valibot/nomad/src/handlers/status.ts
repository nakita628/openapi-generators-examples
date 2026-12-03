import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatusLeader = os.getStatusLeader.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusPeers = os.getStatusPeers.handler(async ({ input }) => { throw new Error('Not implemented') })
