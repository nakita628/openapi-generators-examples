import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVerifiedSenders = os.getVerifiedSenders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerifiedSenders = os.postVerifiedSenders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVerifiedSendersDomains = os.getVerifiedSendersDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postVerifiedSendersResendId = os.postVerifiedSendersResendId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVerifiedSendersStepsCompleted = os.getVerifiedSendersStepsCompleted.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVerifiedSendersVerifyToken = os.getVerifiedSendersVerifyToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteVerifiedSendersId = os.deleteVerifiedSendersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchVerifiedSendersId = os.patchVerifiedSendersId.handler(async ({ input }) => { throw new Error('Not implemented') })
