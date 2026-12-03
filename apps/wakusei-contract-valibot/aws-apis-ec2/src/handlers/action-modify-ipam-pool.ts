import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyIpamPool = os.getActionModifyIpamPool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyIpamPool = os.postActionModifyIpamPool.handler(async ({ input }) => { throw new Error('Not implemented') })
