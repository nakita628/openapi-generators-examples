import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyIdentityIdFormat = os.getActionModifyIdentityIdFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyIdentityIdFormat = os.postActionModifyIdentityIdFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
