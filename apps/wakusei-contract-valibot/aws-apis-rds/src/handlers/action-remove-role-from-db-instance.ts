import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRemoveRoleFromDBInstance = os.getActionRemoveRoleFromDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRemoveRoleFromDBInstance = os.postActionRemoveRoleFromDBInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
