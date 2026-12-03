import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1ContactGroups = os.getV1ContactGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ContactGroups = os.postV1ContactGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ContactGroupsBatchGet = os.getV1ContactGroupsBatchGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1OtherContacts = os.getV1OtherContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OtherContactsSearch = os.getV1OtherContactsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PeopleBatchCreateContacts = os.postV1PeopleBatchCreateContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PeopleBatchDeleteContacts = os.postV1PeopleBatchDeleteContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PeopleBatchGet = os.getV1PeopleBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PeopleBatchUpdateContacts = os.postV1PeopleBatchUpdateContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PeopleCreateContact = os.postV1PeopleCreateContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PeopleListDirectoryPeople = os.getV1PeopleListDirectoryPeople.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PeopleSearchContacts = os.getV1PeopleSearchContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PeopleSearchDirectoryPeople = os.getV1PeopleSearchDirectoryPeople.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ResourceName = os.getV1ResourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ResourceName = os.putV1ResourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ResourceName = os.deleteV1ResourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ResourceNameConnections = os.getV1ResourceNameConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceNameMembersModify = os.postV1ResourceNameMembersModify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceNameCopyOtherContactToMyContactsGroup =
  os.postV1ResourceNameCopyOtherContactToMyContactsGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ResourceNameDeleteContact = os.deleteV1ResourceNameDeleteContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ResourceNameDeleteContactPhoto =
  os.deleteV1ResourceNameDeleteContactPhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ResourceNameUpdateContact = os.patchV1ResourceNameUpdateContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ResourceNameUpdateContactPhoto =
  os.patchV1ResourceNameUpdateContactPhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
