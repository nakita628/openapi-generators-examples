import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShares = os.getShares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShares = os.postShares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharesCompleteSendId = os.postSharesCompleteSendId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSharesId = os.getSharesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSharesId = os.deleteSharesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSharesId = os.patchSharesId.handler(async ({ input }) => { throw new Error('Not implemented') })
