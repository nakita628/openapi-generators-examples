import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdmin = os.getAdmin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdmin = os.patchAdmin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminServiceAnnouncement = os.getAdminServiceAnnouncement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAdminServiceAnnouncement = os.deleteAdminServiceAnnouncement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAdminServiceAnnouncement = os.patchAdminServiceAnnouncement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminServiceAnnouncementHealthOverviews =
  os.getAdminServiceAnnouncementHealthOverviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminServiceAnnouncementHealthOverviews =
  os.postAdminServiceAnnouncementHealthOverviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminServiceAnnouncementHealthOverviewsCount =
  os.getAdminServiceAnnouncementHealthOverviewsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminServiceAnnouncementHealthOverviewsServiceHealthId =
  os.getAdminServiceAnnouncementHealthOverviewsServiceHealthId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminServiceAnnouncementHealthOverviewsServiceHealthId =
  os.deleteAdminServiceAnnouncementHealthOverviewsServiceHealthId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdminServiceAnnouncementHealthOverviewsServiceHealthId =
  os.patchAdminServiceAnnouncementHealthOverviewsServiceHealthId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues =
  os.getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues =
  os.postAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesCount =
  os.getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId =
  os.getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId =
  os.deleteAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId =
  os.patchAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport =
  os.getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdminServiceAnnouncementIssues = os.getAdminServiceAnnouncementIssues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminServiceAnnouncementIssues = os.postAdminServiceAnnouncementIssues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminServiceAnnouncementIssuesCount =
  os.getAdminServiceAnnouncementIssuesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminServiceAnnouncementIssuesServiceHealthIssueId =
  os.getAdminServiceAnnouncementIssuesServiceHealthIssueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminServiceAnnouncementIssuesServiceHealthIssueId =
  os.deleteAdminServiceAnnouncementIssuesServiceHealthIssueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdminServiceAnnouncementIssuesServiceHealthIssueId =
  os.patchAdminServiceAnnouncementIssuesServiceHealthIssueId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminServiceAnnouncementIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport =
  os.getAdminServiceAnnouncementIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdminServiceAnnouncementMessages = os.getAdminServiceAnnouncementMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminServiceAnnouncementMessages = os.postAdminServiceAnnouncementMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminServiceAnnouncementMessagesCount =
  os.getAdminServiceAnnouncementMessagesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminServiceAnnouncementMessagesMicrosoftGraphArchive =
  os.postAdminServiceAnnouncementMessagesMicrosoftGraphArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminServiceAnnouncementMessagesMicrosoftGraphFavorite =
  os.postAdminServiceAnnouncementMessagesMicrosoftGraphFavorite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminServiceAnnouncementMessagesMicrosoftGraphMarkRead =
  os.postAdminServiceAnnouncementMessagesMicrosoftGraphMarkRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminServiceAnnouncementMessagesMicrosoftGraphMarkUnread =
  os.postAdminServiceAnnouncementMessagesMicrosoftGraphMarkUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminServiceAnnouncementMessagesMicrosoftGraphUnarchive =
  os.postAdminServiceAnnouncementMessagesMicrosoftGraphUnarchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminServiceAnnouncementMessagesMicrosoftGraphUnfavorite =
  os.postAdminServiceAnnouncementMessagesMicrosoftGraphUnfavorite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminServiceAnnouncementMessagesServiceUpdateMessageId =
  os.getAdminServiceAnnouncementMessagesServiceUpdateMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminServiceAnnouncementMessagesServiceUpdateMessageId =
  os.deleteAdminServiceAnnouncementMessagesServiceUpdateMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAdminServiceAnnouncementMessagesServiceUpdateMessageId =
  os.patchAdminServiceAnnouncementMessagesServiceUpdateMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments =
  os.getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments =
  os.postAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsCount =
  os.getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId =
  os.getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId =
  os.deleteAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId =
  os.patchAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent =
  os.getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent =
  os.putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive =
  os.getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive =
  os.putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
