import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateIpamPool = os.getActionCreateIpamPool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateIpamPool = os.postActionCreateIpamPool.handler(async ({ input }) => { throw new Error('Not implemented') })
