import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauth2PermissionGrants = os.getOauth2PermissionGrants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOauth2PermissionGrants = os.postOauth2PermissionGrants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauth2PermissionGrantsCount = os.getOauth2PermissionGrantsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauth2PermissionGrantsMicrosoftGraphDelta =
  os.getOauth2PermissionGrantsMicrosoftGraphDelta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauth2PermissionGrantsOAuth2PermissionGrantId =
  os.getOauth2PermissionGrantsOAuth2PermissionGrantId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOauth2PermissionGrantsOAuth2PermissionGrantId =
  os.deleteOauth2PermissionGrantsOAuth2PermissionGrantId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOauth2PermissionGrantsOAuth2PermissionGrantId =
  os.patchOauth2PermissionGrantsOAuth2PermissionGrantId.handler(async ({ input }) => { throw new Error('Not implemented') })
