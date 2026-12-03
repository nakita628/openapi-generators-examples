import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBusinessVerificationGet = os.postBusinessVerificationGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBusinessVerificationCreate = os.postBusinessVerificationCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
