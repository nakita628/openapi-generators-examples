import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteRolePermissionsBoundary =
  os.getActionDeleteRolePermissionsBoundary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteRolePermissionsBoundary =
  os.postActionDeleteRolePermissionsBoundary.handler(async ({ input }) => { throw new Error('Not implemented') })
