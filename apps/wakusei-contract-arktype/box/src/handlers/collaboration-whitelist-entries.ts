import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollaborationWhitelistEntries = os.getCollaborationWhitelistEntries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCollaborationWhitelistEntries = os.postCollaborationWhitelistEntries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCollaborationWhitelistEntriesCollaborationWhitelistEntryId =
  os.getCollaborationWhitelistEntriesCollaborationWhitelistEntryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId =
  os.deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
