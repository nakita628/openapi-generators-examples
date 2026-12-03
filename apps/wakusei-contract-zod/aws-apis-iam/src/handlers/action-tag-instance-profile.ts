import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTagInstanceProfile = os.getActionTagInstanceProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionTagInstanceProfile = os.postActionTagInstanceProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
