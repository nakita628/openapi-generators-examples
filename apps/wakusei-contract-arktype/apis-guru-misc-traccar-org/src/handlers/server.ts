import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServer = os.getServer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServer = os.putServer.handler(async ({ input }) => { throw new Error('Not implemented') })
