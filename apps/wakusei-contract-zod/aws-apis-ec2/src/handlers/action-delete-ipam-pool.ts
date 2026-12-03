import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteIpamPool = os.getActionDeleteIpamPool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteIpamPool = os.postActionDeleteIpamPool.handler(async ({ input }) => { throw new Error('Not implemented') })
