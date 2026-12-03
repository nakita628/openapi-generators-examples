import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetDefaultPolicyVersion = os.getActionSetDefaultPolicyVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetDefaultPolicyVersion = os.postActionSetDefaultPolicyVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
