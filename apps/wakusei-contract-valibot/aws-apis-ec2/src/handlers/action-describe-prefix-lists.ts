import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribePrefixLists = os.getActionDescribePrefixLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribePrefixLists = os.postActionDescribePrefixLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
