import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIsAlivePing = os.getIsAlivePing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIsAliveVer = os.getIsAliveVer.handler(async ({ input }) => { throw new Error('Not implemented') })
