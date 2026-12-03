import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteRolePolicy = os.getActionDeleteRolePolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteRolePolicy = os.postActionDeleteRolePolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
