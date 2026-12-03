import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteIdentityPolicy = os.getActionDeleteIdentityPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteIdentityPolicy = os.postActionDeleteIdentityPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
