import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVerifications = os.getVerifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVerificationsVerificationId = os.getVerificationsVerificationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
