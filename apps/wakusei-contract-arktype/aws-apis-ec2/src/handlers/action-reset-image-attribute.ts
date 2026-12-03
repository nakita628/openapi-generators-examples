import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResetImageAttribute = os.getActionResetImageAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionResetImageAttribute = os.postActionResetImageAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
