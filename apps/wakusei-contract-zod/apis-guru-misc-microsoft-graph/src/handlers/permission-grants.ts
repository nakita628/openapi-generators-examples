import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPermissionGrants = os.getPermissionGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPermissionGrants = os.postPermissionGrants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPermissionGrantsMicrosoftGraphGetAvailableExtensionProperties =
  os.postPermissionGrantsMicrosoftGraphGetAvailableExtensionProperties.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPermissionGrantsMicrosoftGraphGetByIds =
  os.postPermissionGrantsMicrosoftGraphGetByIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPermissionGrantsMicrosoftGraphValidateProperties =
  os.postPermissionGrantsMicrosoftGraphValidateProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPermissionGrantsResourceSpecificPermissionGrantId =
  os.getPermissionGrantsResourceSpecificPermissionGrantId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePermissionGrantsResourceSpecificPermissionGrantId =
  os.deletePermissionGrantsResourceSpecificPermissionGrantId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPermissionGrantsResourceSpecificPermissionGrantId =
  os.patchPermissionGrantsResourceSpecificPermissionGrantId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberGroups =
  os.postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberGroups.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberObjects =
  os.postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberObjects.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberGroups =
  os.postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberGroups.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberObjects =
  os.postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberObjects.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphRestore =
  os.postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphRestore.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
