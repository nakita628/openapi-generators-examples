import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSendersList = os.postSendersList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendersDomains = os.postSendersDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendersAddDomain = os.postSendersAddDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendersCheckDomain = os.postSendersCheckDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendersVerifyDomain = os.postSendersVerifyDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendersInfo = os.postSendersInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendersTimeSeries = os.postSendersTimeSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendersDeleteDomain = os.postSendersDeleteDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
