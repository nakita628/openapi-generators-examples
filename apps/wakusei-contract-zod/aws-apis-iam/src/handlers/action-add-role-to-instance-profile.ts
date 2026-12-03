import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAddRoleToInstanceProfile = os.getActionAddRoleToInstanceProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAddRoleToInstanceProfile = os.postActionAddRoleToInstanceProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
