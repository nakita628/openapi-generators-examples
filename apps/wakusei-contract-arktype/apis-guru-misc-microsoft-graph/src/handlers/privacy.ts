import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPrivacy = os.getPrivacy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPrivacy = os.patchPrivacy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrivacySubjectRightsRequests = os.getPrivacySubjectRightsRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPrivacySubjectRightsRequests = os.postPrivacySubjectRightsRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrivacySubjectRightsRequestsCount = os.getPrivacySubjectRightsRequestsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrivacySubjectRightsRequestsSubjectRightsRequestId =
  os.getPrivacySubjectRightsRequestsSubjectRightsRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrivacySubjectRightsRequestsSubjectRightsRequestId =
  os.deletePrivacySubjectRightsRequestsSubjectRightsRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPrivacySubjectRightsRequestsSubjectRightsRequestId =
  os.patchPrivacySubjectRightsRequestsSubjectRightsRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalAttachment =
  os.getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalAttachment.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalReport =
  os.getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalReport.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes =
  os.getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes =
  os.postPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesCount =
  os.getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId =
  os.getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deletePrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId =
  os.deletePrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId =
  os.patchPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdTeam =
  os.getPrivacySubjectRightsRequestsSubjectRightsRequestIdTeam.handler(async ({ input }) => { throw new Error('Not implemented') })
