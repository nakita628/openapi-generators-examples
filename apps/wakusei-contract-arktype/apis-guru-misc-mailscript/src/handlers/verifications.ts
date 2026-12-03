import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVerifications = os.getVerifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerifications = os.postVerifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerificationsVerificationVerify = os.postVerificationsVerificationVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
