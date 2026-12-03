import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLists = os.getLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLists = os.postLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsFromListIdContactsContactIdToListId =
  os.putListsFromListIdContactsContactIdToListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsListId = os.getListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsListId = os.putListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteListsListId = os.deleteListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsListIdContacts = os.getListsListIdContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListsListIdContacts = os.postListsListIdContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsListIdContactsContactId = os.getListsListIdContactsContactId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putListsListIdContactsContactId = os.putListsListIdContactsContactId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteListsListIdContactsContactId = os.deleteListsListIdContactsContactId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getListsListIdExportFilenameFilename = os.getListsListIdExportFilenameFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postListsListIdImport = os.postListsListIdImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListsListIdImportCsvPreview = os.postListsListIdImportCsvPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getListsListIdImportFields = os.getListsListIdImportFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putListsListIdRemoveDuplicates = os.putListsListIdRemoveDuplicates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putListsListIdRemoveOptedOutContactsOptOutListId =
  os.putListsListIdRemoveOptedOutContactsOptOutListId.handler(async ({ input }) => { throw new Error('Not implemented') })
