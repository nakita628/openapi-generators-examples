import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQuota = os.postQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotaSpecName = os.getQuotaSpecName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotaSpecName = os.postQuotaSpecName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuotaSpecName = os.deleteQuotaSpecName.handler(async ({ input }) => { throw new Error('Not implemented') })
