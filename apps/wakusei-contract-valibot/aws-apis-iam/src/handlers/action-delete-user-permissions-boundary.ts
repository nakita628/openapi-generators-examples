import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteUserPermissionsBoundary =
  os.getActionDeleteUserPermissionsBoundary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteUserPermissionsBoundary =
  os.postActionDeleteUserPermissionsBoundary.handler(async ({ input }) => { throw new Error('Not implemented') })
