import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteInstanceProfile = os.getActionDeleteInstanceProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteInstanceProfile = os.postActionDeleteInstanceProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
