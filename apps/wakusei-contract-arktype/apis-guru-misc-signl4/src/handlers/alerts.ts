import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAlerts = os.postAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertsAcknowledgeAll = os.postAlertsAcknowledgeAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertsAcknowledgeMultiple = os.postAlertsAcknowledgeMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAlertsCloseAll = os.postAlertsCloseAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertsCloseMultiple = os.postAlertsCloseMultiple.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertsPaged = os.postAlertsPaged.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlertsReport = os.getAlertsReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertsUndoAcknowledgeMultiple = os.postAlertsUndoAcknowledgeMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAlertsUndoCloseMultiple = os.postAlertsUndoCloseMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlertsAlertId = os.getAlertsAlertId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertsAlertIdAcknowledge = os.postAlertsAlertIdAcknowledge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAlertsAlertIdAnnotate = os.postAlertsAlertIdAnnotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlertsAlertIdAnnotations = os.getAlertsAlertIdAnnotations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlertsAlertIdAttachments = os.getAlertsAlertIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlertsAlertIdAttachmentsAttachmentId =
  os.getAlertsAlertIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertsAlertIdClose = os.postAlertsAlertIdClose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlertsAlertIdNotifications = os.getAlertsAlertIdNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlertsAlertIdOverview = os.getAlertsAlertIdOverview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlertsAlertIdUndoAcknowledge = os.postAlertsAlertIdUndoAcknowledge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAlertsAlertIdUndoClose = os.postAlertsAlertIdUndoClose.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
