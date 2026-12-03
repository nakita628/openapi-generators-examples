import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionImportStacksToStackSet = os.getActionImportStacksToStackSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionImportStacksToStackSet = os.postActionImportStacksToStackSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
