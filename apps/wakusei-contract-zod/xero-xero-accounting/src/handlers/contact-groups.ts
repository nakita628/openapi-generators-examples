import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContactGroups = os.getContactGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putContactGroups = os.putContactGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactGroupsContactGroupID = os.getContactGroupsContactGroupID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postContactGroupsContactGroupID = os.postContactGroupsContactGroupID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putContactGroupsContactGroupIDContacts =
  os.putContactGroupsContactGroupIDContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContactGroupsContactGroupIDContacts =
  os.deleteContactGroupsContactGroupIDContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContactGroupsContactGroupIDContactsContactID =
  os.deleteContactGroupsContactGroupIDContactsContactID.handler(async ({ input }) => { throw new Error('Not implemented') })
