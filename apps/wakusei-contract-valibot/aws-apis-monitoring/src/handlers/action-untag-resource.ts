import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUntagResource = os.getActionUntagResource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUntagResource = os.postActionUntagResource.handler(async ({ input }) => { throw new Error('Not implemented') })
