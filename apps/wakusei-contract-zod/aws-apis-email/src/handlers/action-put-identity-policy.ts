import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutIdentityPolicy = os.getActionPutIdentityPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPutIdentityPolicy = os.postActionPutIdentityPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
