import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAdminAuthUnlinkAll = os.postAdminAuthUnlinkAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminConfig = os.getAdminConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminConfig = os.putAdminConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminConfigDefaults = os.getAdminConfigDefaults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminConfigStorageTemplate = os.getAdminConfigStorageTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminConfigStorageTemplatePreview =
  os.postAdminConfigStorageTemplatePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminDatabaseBackups = os.getAdminDatabaseBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminDatabaseBackups = os.deleteAdminDatabaseBackups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminDatabaseBackupsStartRestore = os.postAdminDatabaseBackupsStartRestore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminDatabaseBackupsUpload = os.postAdminDatabaseBackupsUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminDatabaseBackupsFilename = os.getAdminDatabaseBackupsFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminIntegrityReport = os.getAdminIntegrityReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminIntegrityReportId = os.deleteAdminIntegrityReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminIntegrityReportIdFile = os.getAdminIntegrityReportIdFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminIntegrityReportTypeCsv = os.getAdminIntegrityReportTypeCsv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminIntegritySummary = os.getAdminIntegritySummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminMaintenance = os.postAdminMaintenance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminMaintenanceDetectInstall = os.getAdminMaintenanceDetectInstall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminMaintenanceLogin = os.postAdminMaintenanceLogin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminMaintenanceStatus = os.getAdminMaintenanceStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminNotifications = os.postAdminNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminNotificationsTemplatesName = os.postAdminNotificationsTemplatesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminNotificationsTemplatesNamePreview =
  os.postAdminNotificationsTemplatesNamePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminNotificationsTestEmail = os.postAdminNotificationsTestEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminUsers = os.getAdminUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminUsers = os.postAdminUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminUsersId = os.getAdminUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminUsersId = os.putAdminUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdminUsersId = os.deleteAdminUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminUsersIdCalendarHeatmap = os.getAdminUsersIdCalendarHeatmap.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAdminUsersIdPreferences = os.getAdminUsersIdPreferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminUsersIdPreferences = os.putAdminUsersIdPreferences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminUsersIdRestore = os.postAdminUsersIdRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminUsersIdSessions = os.getAdminUsersIdSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdminUsersIdStatistics = os.getAdminUsersIdStatistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
