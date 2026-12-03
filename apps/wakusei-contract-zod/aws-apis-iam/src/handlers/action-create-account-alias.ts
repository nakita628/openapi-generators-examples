import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateAccountAlias = os.getActionCreateAccountAlias.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateAccountAlias = os.postActionCreateAccountAlias.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
