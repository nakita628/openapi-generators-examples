import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroups = os.postGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsMessagesMetadataFilters = os.postGroupsMessagesMetadataFilters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsMessagesID = os.getGroupsMessagesID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsMessagesID = os.deleteGroupsMessagesID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsMessagesIDMetadata = os.getGroupsMessagesIDMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGroupsMessagesIDMetadata = os.postGroupsMessagesIDMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsMessagesIDMetadataCollections =
  os.getGroupsMessagesIDMetadataCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsSchedules = os.postGroupsSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsStatuses = os.getGroupsStatuses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsID = os.getGroupsID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGroupsID = os.patchGroupsID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsIDMemberships = os.getGroupsIDMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsIDMemberships = os.postGroupsIDMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsIDMemberships = os.deleteGroupsIDMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchGroupsIDMemberships = os.patchGroupsIDMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsIDMessages = os.getGroupsIDMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsIDMessages = os.postGroupsIDMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsIDSchedules = os.postGroupsIDSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsIDStatuses = os.getGroupsIDStatuses.handler(async ({ input }) => { throw new Error('Not implemented') })
