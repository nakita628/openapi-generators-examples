import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRemoveUserFromGroup = os.getActionRemoveUserFromGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRemoveUserFromGroup = os.postActionRemoveUserFromGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
