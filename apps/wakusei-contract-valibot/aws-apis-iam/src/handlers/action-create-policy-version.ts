import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreatePolicyVersion = os.getActionCreatePolicyVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreatePolicyVersion = os.postActionCreatePolicyVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
