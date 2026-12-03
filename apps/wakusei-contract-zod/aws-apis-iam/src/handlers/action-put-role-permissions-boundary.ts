import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutRolePermissionsBoundary = os.getActionPutRolePermissionsBoundary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPutRolePermissionsBoundary = os.postActionPutRolePermissionsBoundary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
