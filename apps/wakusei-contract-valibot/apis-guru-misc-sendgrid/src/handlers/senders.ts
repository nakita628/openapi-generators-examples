import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSenders = os.getSenders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSenders = os.postSenders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSendersSenderId = os.getSendersSenderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSendersSenderId = os.deleteSendersSenderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSendersSenderId = os.patchSendersSenderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendersSenderIdResendVerification =
  os.postSendersSenderIdResendVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
