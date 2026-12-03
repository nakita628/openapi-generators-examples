import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteOptionGroup = os.getActionDeleteOptionGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteOptionGroup = os.postActionDeleteOptionGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
