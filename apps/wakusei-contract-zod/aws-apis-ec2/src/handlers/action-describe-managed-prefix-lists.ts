import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeManagedPrefixLists = os.getActionDescribeManagedPrefixLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeManagedPrefixLists = os.postActionDescribeManagedPrefixLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
