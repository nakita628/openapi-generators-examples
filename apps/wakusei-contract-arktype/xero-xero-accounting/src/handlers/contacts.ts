import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContacts = os.getContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContacts = os.postContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putContacts = os.putContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsContactNumber = os.getContactsContactNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsContactID = os.getContactsContactID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactsContactID = os.postContactsContactID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsContactIDAttachments = os.getContactsContactIDAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContactsContactIDAttachmentsAttachmentID =
  os.getContactsContactIDAttachmentsAttachmentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsContactIDAttachmentsFileName =
  os.getContactsContactIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactsContactIDAttachmentsFileName =
  os.postContactsContactIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putContactsContactIDAttachmentsFileName =
  os.putContactsContactIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsContactIDCISSettings = os.getContactsContactIDCISSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getContactsContactIDHistory = os.getContactsContactIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putContactsContactIDHistory = os.putContactsContactIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
