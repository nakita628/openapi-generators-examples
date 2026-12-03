import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOooEntriesOooEntryGid = os.getOooEntriesOooEntryGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOooEntriesOooEntryGid = os.putOooEntriesOooEntryGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOooEntriesOooEntryGid = os.deleteOooEntriesOooEntryGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOooEntries = os.getOooEntries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOooEntries = os.postOooEntries.handler(async ({ input }) => { throw new Error('Not implemented') })
