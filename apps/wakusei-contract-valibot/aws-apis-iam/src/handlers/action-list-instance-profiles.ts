import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListInstanceProfiles = os.getActionListInstanceProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListInstanceProfiles = os.postActionListInstanceProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
