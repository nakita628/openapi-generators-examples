import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionExecuteChangeSet = os.getActionExecuteChangeSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionExecuteChangeSet = os.postActionExecuteChangeSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
