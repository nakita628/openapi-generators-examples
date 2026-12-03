import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServerInfo = os.getServerInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServerPing = os.getServerPing.handler(async ({ input }) => { throw new Error('Not implemented') })
