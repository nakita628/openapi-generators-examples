import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetStats = os.getGetStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetStats = os.postGetStats.handler(async ({ input }) => { throw new Error('Not implemented') })
