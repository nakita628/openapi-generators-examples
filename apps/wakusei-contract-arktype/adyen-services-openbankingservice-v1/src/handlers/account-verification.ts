import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountVerificationReportsCode = os.getAccountVerificationReportsCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountVerificationRoutes = os.postAccountVerificationRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
