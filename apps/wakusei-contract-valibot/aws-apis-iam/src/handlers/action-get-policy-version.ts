import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetPolicyVersion = os.getActionGetPolicyVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetPolicyVersion = os.postActionGetPolicyVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
