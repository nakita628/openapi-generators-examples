import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateOptionGroup = os.getActionCreateOptionGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateOptionGroup = os.postActionCreateOptionGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
