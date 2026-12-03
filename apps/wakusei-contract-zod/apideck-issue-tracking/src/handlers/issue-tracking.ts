import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIssueTrackingCollections = os.getIssueTrackingCollections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIssueTrackingCollectionsCollectionId =
  os.getIssueTrackingCollectionsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIssueTrackingCollectionsCollectionIdTags =
  os.getIssueTrackingCollectionsCollectionIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIssueTrackingCollectionsCollectionIdTickets =
  os.getIssueTrackingCollectionsCollectionIdTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIssueTrackingCollectionsCollectionIdTickets =
  os.postIssueTrackingCollectionsCollectionIdTickets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIssueTrackingCollectionsCollectionIdTicketsTicketId =
  os.getIssueTrackingCollectionsCollectionIdTicketsTicketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIssueTrackingCollectionsCollectionIdTicketsTicketId =
  os.deleteIssueTrackingCollectionsCollectionIdTicketsTicketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIssueTrackingCollectionsCollectionIdTicketsTicketId =
  os.patchIssueTrackingCollectionsCollectionIdTicketsTicketId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdComments =
  os.getIssueTrackingCollectionsCollectionIdTicketsTicketIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIssueTrackingCollectionsCollectionIdTicketsTicketIdComments =
  os.postIssueTrackingCollectionsCollectionIdTicketsTicketIdComments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId =
  os.getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId =
  os.deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId =
  os.patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIssueTrackingCollectionsCollectionIdUsers =
  os.getIssueTrackingCollectionsCollectionIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIssueTrackingCollectionsCollectionIdUsersId =
  os.getIssueTrackingCollectionsCollectionIdUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
