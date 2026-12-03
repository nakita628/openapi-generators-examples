import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVlmMonitor = os.getVlmMonitor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVlmMonitor = os.postVlmMonitor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVlmMonitor = os.deleteVlmMonitor.handler(async ({ input }) => { throw new Error('Not implemented') })
