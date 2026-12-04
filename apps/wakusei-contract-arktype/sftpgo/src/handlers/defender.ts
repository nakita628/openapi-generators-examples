import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDefenderHosts = os.getDefenderHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDefenderHostsId = os.getDefenderHostsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDefenderHostsId = os.deleteDefenderHostsId.handler(async ({ input }) => { throw new Error('Not implemented') })
