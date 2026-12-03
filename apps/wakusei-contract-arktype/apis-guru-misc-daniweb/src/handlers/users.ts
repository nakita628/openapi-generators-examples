import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersInvites = os.postUsersInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMetadataFilters = os.postUsersMetadataFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersNearby = os.getUsersNearby.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersSearches = os.postUsersSearches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersID = os.getUsersID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIDGroups = os.getUsersIDGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIDGroupsMessages = os.getUsersIDGroupsMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersIDMessages = os.postUsersIDMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIDMetadata = os.getUsersIDMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersIDMetadata = os.postUsersIDMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIDMetadataCollections = os.getUsersIDMetadataCollections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIDPositions = os.getUsersIDPositions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIDSynergies = os.getUsersIDSynergies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersIDSynergies = os.patchUsersIDSynergies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsers = os.patchUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
