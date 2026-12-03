import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResetInstanceAttribute = os.getActionResetInstanceAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionResetInstanceAttribute = os.postActionResetInstanceAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
