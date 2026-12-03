import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyUserGroup = os.getActionModifyUserGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyUserGroup = os.postActionModifyUserGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
