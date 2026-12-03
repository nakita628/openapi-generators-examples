import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSipPhones = os.getSipPhones.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSipPhones = os.postSipPhones.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSipPhonesPhoneId = os.deleteSipPhonesPhoneId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSipPhonesPhoneId = os.patchSipPhonesPhoneId.handler(async ({ input }) => { throw new Error('Not implemented') })
