import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeletePolicyVersion = os.getActionDeletePolicyVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeletePolicyVersion = os.postActionDeletePolicyVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
