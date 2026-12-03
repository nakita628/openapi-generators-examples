import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribePolicies = os.getActionDescribePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribePolicies = os.postActionDescribePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
