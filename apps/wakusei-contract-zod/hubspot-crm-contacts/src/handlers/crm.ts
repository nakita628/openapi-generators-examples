import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrmObjects202609Contacts = os.getCrmObjects202609Contacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjects202609Contacts = os.postCrmObjects202609Contacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjects202609ContactsBatchArchive =
  os.postCrmObjects202609ContactsBatchArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjects202609ContactsBatchCreate =
  os.postCrmObjects202609ContactsBatchCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjects202609ContactsBatchRead =
  os.postCrmObjects202609ContactsBatchRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjects202609ContactsBatchUpdate =
  os.postCrmObjects202609ContactsBatchUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjects202609ContactsBatchUpsert =
  os.postCrmObjects202609ContactsBatchUpsert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjects202609ContactsGdprDelete =
  os.postCrmObjects202609ContactsGdprDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjects202609ContactsMerge = os.postCrmObjects202609ContactsMerge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjects202609ContactsSearch = os.postCrmObjects202609ContactsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCrmObjects202609ContactsContactId = os.getCrmObjects202609ContactsContactId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCrmObjects202609ContactsContactId =
  os.deleteCrmObjects202609ContactsContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmObjects202609ContactsContactId =
  os.patchCrmObjects202609ContactsContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmObjects202609ContactsContactIdAssociationsToObjectType =
  os.getCrmObjects202609ContactsContactIdAssociationsToObjectType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId =
  os.putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId =
  os.putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId =
  os.deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
