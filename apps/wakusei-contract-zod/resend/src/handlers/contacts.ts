import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContacts = os.getContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContacts = os.postContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsImports = os.getContactsImports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactsImports = os.postContactsImports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsImportsId = os.getContactsImportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsId = os.getContactsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContactsId = os.deleteContactsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchContactsId = os.patchContactsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsContactIdSegments = os.getContactsContactIdSegments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postContactsContactIdSegmentsSegmentId =
  os.postContactsContactIdSegmentsSegmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContactsContactIdSegmentsSegmentId =
  os.deleteContactsContactIdSegmentsSegmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsContactIdTopics = os.getContactsContactIdTopics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchContactsContactIdTopics = os.patchContactsContactIdTopics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
