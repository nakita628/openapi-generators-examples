import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWaitlistEntries = os.getWaitlistEntries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWaitlistEntries = os.postWaitlistEntries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWaitlistEntriesWaitlistEntryId = os.deleteWaitlistEntriesWaitlistEntryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWaitlistEntriesWaitlistEntryIdInvite =
  os.postWaitlistEntriesWaitlistEntryIdInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWaitlistEntriesWaitlistEntryIdReject =
  os.postWaitlistEntriesWaitlistEntryIdReject.handler(async ({ input }) => { throw new Error('Not implemented') })
