import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPermissionAppsAppId = os.getPermissionAppsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPermissionAppsAppId = os.postPermissionAppsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePermissionAppsAppId = os.deletePermissionAppsAppId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
