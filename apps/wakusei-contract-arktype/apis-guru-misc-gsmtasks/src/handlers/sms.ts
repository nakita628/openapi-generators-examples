import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSms = os.getSms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSms = os.postSms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmsId = os.getSmsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSmsId = os.putSmsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSmsId = os.deleteSmsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSmsId = os.patchSmsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSmsIdResend = os.postSmsIdResend.handler(async ({ input }) => { throw new Error('Not implemented') })
