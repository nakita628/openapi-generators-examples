import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateVerifiedAccessGroup = os.getActionCreateVerifiedAccessGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateVerifiedAccessGroup = os.postActionCreateVerifiedAccessGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
