import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutDataProtectionPolicy = os.getActionPutDataProtectionPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPutDataProtectionPolicy = os.postActionPutDataProtectionPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
