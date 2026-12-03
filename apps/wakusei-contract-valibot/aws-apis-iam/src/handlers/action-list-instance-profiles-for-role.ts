import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListInstanceProfilesForRole = os.getActionListInstanceProfilesForRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListInstanceProfilesForRole =
  os.postActionListInstanceProfilesForRole.handler(async ({ input }) => { throw new Error('Not implemented') })
