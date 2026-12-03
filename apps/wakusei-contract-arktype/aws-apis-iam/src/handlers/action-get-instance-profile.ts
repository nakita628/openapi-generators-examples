import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetInstanceProfile = os.getActionGetInstanceProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetInstanceProfile = os.postActionGetInstanceProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
