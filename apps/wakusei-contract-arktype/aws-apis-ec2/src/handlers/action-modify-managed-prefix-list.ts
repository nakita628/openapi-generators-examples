import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyManagedPrefixList = os.getActionModifyManagedPrefixList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyManagedPrefixList = os.postActionModifyManagedPrefixList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
