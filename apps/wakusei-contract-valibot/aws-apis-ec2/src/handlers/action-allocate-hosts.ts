import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAllocateHosts = os.getActionAllocateHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAllocateHosts = os.postActionAllocateHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
