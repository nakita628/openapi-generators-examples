import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteAccountAlias = os.getActionDeleteAccountAlias.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteAccountAlias = os.postActionDeleteAccountAlias.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
