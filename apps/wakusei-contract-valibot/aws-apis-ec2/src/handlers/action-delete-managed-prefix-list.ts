import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteManagedPrefixList = os.getActionDeleteManagedPrefixList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteManagedPrefixList = os.postActionDeleteManagedPrefixList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
