import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSendQuota = os.getActionGetSendQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetSendQuota = os.postActionGetSendQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
