import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUser = os.getUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUser = os.putUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserApiKeys = os.getUserApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserApiKeys = os.postUserApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserApiKeysId = os.deleteUserApiKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserOtpApp = os.postUserOtpApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserOtpApp = os.deleteUserOtpApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserOtpRecoveryCodes = os.getUserOtpRecoveryCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserOtpRecoveryCodes = os.postUserOtpRecoveryCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserOtpSms = os.postUserOtpSms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserOtpSms = os.deleteUserOtpSms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserOtpSmsReceive = os.postUserOtpSmsReceive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserOtpVerifyOtp = os.postUserOtpVerifyOtp.handler(async ({ input }) => { throw new Error('Not implemented') })
