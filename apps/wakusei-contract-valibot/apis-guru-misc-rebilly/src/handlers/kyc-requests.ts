import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKycRequests = os.getKycRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKycRequests = os.postKycRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKycRequestsId = os.getKycRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKycRequestsId = os.deleteKycRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchKycRequestsId = os.patchKycRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })
