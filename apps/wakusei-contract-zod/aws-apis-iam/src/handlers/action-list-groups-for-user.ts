import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListGroupsForUser = os.getActionListGroupsForUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListGroupsForUser = os.postActionListGroupsForUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
