import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTargetPoliciesPolicyName = os.postTargetPoliciesPolicyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTargetPoliciesPolicyName = os.putTargetPoliciesPolicyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
