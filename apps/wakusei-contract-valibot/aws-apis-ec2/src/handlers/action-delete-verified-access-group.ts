import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVerifiedAccessGroup = os.getActionDeleteVerifiedAccessGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteVerifiedAccessGroup = os.postActionDeleteVerifiedAccessGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
