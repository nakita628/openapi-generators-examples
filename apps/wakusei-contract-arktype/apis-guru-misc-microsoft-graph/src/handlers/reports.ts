import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReports = os.getReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReports = os.patchReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsDailyPrintUsageByPrinter = os.getReportsDailyPrintUsageByPrinter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReportsDailyPrintUsageByPrinter = os.postReportsDailyPrintUsageByPrinter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportsDailyPrintUsageByPrinterCount =
  os.getReportsDailyPrintUsageByPrinterCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsDailyPrintUsageByPrinterPrintUsageByPrinterId =
  os.getReportsDailyPrintUsageByPrinterPrintUsageByPrinterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportsDailyPrintUsageByPrinterPrintUsageByPrinterId =
  os.deleteReportsDailyPrintUsageByPrinterPrintUsageByPrinterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReportsDailyPrintUsageByPrinterPrintUsageByPrinterId =
  os.patchReportsDailyPrintUsageByPrinterPrintUsageByPrinterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsDailyPrintUsageByUser = os.getReportsDailyPrintUsageByUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReportsDailyPrintUsageByUser = os.postReportsDailyPrintUsageByUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportsDailyPrintUsageByUserCount = os.getReportsDailyPrintUsageByUserCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportsDailyPrintUsageByUserPrintUsageByUserId =
  os.getReportsDailyPrintUsageByUserPrintUsageByUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportsDailyPrintUsageByUserPrintUsageByUserId =
  os.deleteReportsDailyPrintUsageByUserPrintUsageByUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReportsDailyPrintUsageByUserPrintUsageByUserId =
  os.patchReportsDailyPrintUsageByUserPrintUsageByUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphDeviceConfigurationDeviceActivity =
  os.getReportsMicrosoftGraphDeviceConfigurationDeviceActivity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphDeviceConfigurationUserActivity =
  os.getReportsMicrosoftGraphDeviceConfigurationUserActivity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetEmailActivityCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetEmailActivityCountsPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetEmailActivityUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetEmailActivityUserCountsPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetEmailActivityUserDetailDateDate =
  os.getReportsMicrosoftGraphGetEmailActivityUserDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetEmailActivityUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetEmailActivityUserDetailPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetEmailAppUsageAppsUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetEmailAppUsageAppsUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetEmailAppUsageUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetEmailAppUsageUserCountsPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetEmailAppUsageUserDetailDateDate =
  os.getReportsMicrosoftGraphGetEmailAppUsageUserDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetEmailAppUsageUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetEmailAppUsageUserDetailPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetEmailAppUsageVersionsUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetEmailAppUsageVersionsUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetGroupArchivedPrintJobsGroupIdGroupIdStartDateTimeStartDateTimeEndDateTimeEndDateTime =
  os.getReportsMicrosoftGraphGetGroupArchivedPrintJobsGroupIdGroupIdStartDateTimeStartDateTimeEndDateTimeEndDateTime.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetM365AppPlatformUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetM365AppPlatformUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetM365AppUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetM365AppUserCountsPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetM365AppUserDetailDateDate =
  os.getReportsMicrosoftGraphGetM365AppUserDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetM365AppUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetM365AppUserDetailPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetMailboxUsageDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetMailboxUsageDetailPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetMailboxUsageMailboxCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetMailboxUsageMailboxCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetMailboxUsageQuotaStatusMailboxCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetMailboxUsageQuotaStatusMailboxCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetMailboxUsageStoragePeriodPeriod =
  os.getReportsMicrosoftGraphGetMailboxUsageStoragePeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetOffice365ActivationCounts =
  os.getReportsMicrosoftGraphGetOffice365ActivationCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetOffice365ActivationsUserCounts =
  os.getReportsMicrosoftGraphGetOffice365ActivationsUserCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetOffice365ActivationsUserDetail =
  os.getReportsMicrosoftGraphGetOffice365ActivationsUserDetail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetOffice365ActiveUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetOffice365ActiveUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOffice365ActiveUserDetailDateDate =
  os.getReportsMicrosoftGraphGetOffice365ActiveUserDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetOffice365ActiveUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetOffice365ActiveUserDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOffice365GroupsActivityCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetOffice365GroupsActivityCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOffice365GroupsActivityDetailDateDate =
  os.getReportsMicrosoftGraphGetOffice365GroupsActivityDetailDateDate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOffice365GroupsActivityDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetOffice365GroupsActivityDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOffice365GroupsActivityFileCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetOffice365GroupsActivityFileCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOffice365GroupsActivityGroupCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetOffice365GroupsActivityGroupCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOffice365GroupsActivityStoragePeriodPeriod =
  os.getReportsMicrosoftGraphGetOffice365GroupsActivityStoragePeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOffice365ServicesUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetOffice365ServicesUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOneDriveActivityFileCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetOneDriveActivityFileCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOneDriveActivityUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetOneDriveActivityUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOneDriveActivityUserDetailDateDate =
  os.getReportsMicrosoftGraphGetOneDriveActivityUserDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetOneDriveActivityUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetOneDriveActivityUserDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOneDriveUsageAccountCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetOneDriveUsageAccountCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOneDriveUsageAccountDetailDateDate =
  os.getReportsMicrosoftGraphGetOneDriveUsageAccountDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetOneDriveUsageAccountDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetOneDriveUsageAccountDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetOneDriveUsageFileCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetOneDriveUsageFileCountsPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetOneDriveUsageStoragePeriodPeriod =
  os.getReportsMicrosoftGraphGetOneDriveUsageStoragePeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetPrinterArchivedPrintJobsPrinterIdPrinterIdStartDateTimeStartDateTimeEndDateTimeEndDateTime =
  os.getReportsMicrosoftGraphGetPrinterArchivedPrintJobsPrinterIdPrinterIdStartDateTimeStartDateTimeEndDateTimeEndDateTime.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSharePointActivityFileCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSharePointActivityFileCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSharePointActivityPagesPeriodPeriod =
  os.getReportsMicrosoftGraphGetSharePointActivityPagesPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetSharePointActivityUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSharePointActivityUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSharePointActivityUserDetailDateDate =
  os.getReportsMicrosoftGraphGetSharePointActivityUserDetailDateDate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSharePointActivityUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetSharePointActivityUserDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSharePointSiteUsageDetailDateDate =
  os.getReportsMicrosoftGraphGetSharePointSiteUsageDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetSharePointSiteUsageDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetSharePointSiteUsageDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSharePointSiteUsageFileCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSharePointSiteUsageFileCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSharePointSiteUsagePagesPeriodPeriod =
  os.getReportsMicrosoftGraphGetSharePointSiteUsagePagesPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSharePointSiteUsageSiteCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSharePointSiteUsageSiteCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSharePointSiteUsageStoragePeriodPeriod =
  os.getReportsMicrosoftGraphGetSharePointSiteUsageStoragePeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessActivityCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessActivityCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessActivityUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessActivityUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailDateDate =
  os.getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailDateDate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageDistributionUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageDistributionUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailDateDate =
  os.getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailDateDate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityMinuteCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityMinuteCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityMinuteCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityMinuteCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityMinuteCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityMinuteCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetTeamsDeviceUsageDistributionUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetTeamsDeviceUsageDistributionUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetTeamsDeviceUsageUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetTeamsDeviceUsageUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailDateDate =
  os.getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetTeamsUserActivityCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetTeamsUserActivityCountsPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetTeamsUserActivityUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetTeamsUserActivityUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetTeamsUserActivityUserDetailDateDate =
  os.getReportsMicrosoftGraphGetTeamsUserActivityUserDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetTeamsUserActivityUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetTeamsUserActivityUserDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetUserArchivedPrintJobsUserIdUserIdStartDateTimeStartDateTimeEndDateTimeEndDateTime =
  os.getReportsMicrosoftGraphGetUserArchivedPrintJobsUserIdUserIdStartDateTimeStartDateTimeEndDateTimeEndDateTime.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetYammerActivityCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetYammerActivityCountsPeriodPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetYammerActivityUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetYammerActivityUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetYammerActivityUserDetailDateDate =
  os.getReportsMicrosoftGraphGetYammerActivityUserDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetYammerActivityUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetYammerActivityUserDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetYammerDeviceUsageDistributionUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetYammerDeviceUsageDistributionUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetYammerDeviceUsageUserCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetYammerDeviceUsageUserCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailDateDate =
  os.getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetYammerGroupsActivityCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetYammerGroupsActivityCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetYammerGroupsActivityDetailDateDate =
  os.getReportsMicrosoftGraphGetYammerGroupsActivityDetailDateDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphGetYammerGroupsActivityDetailPeriodPeriod =
  os.getReportsMicrosoftGraphGetYammerGroupsActivityDetailPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphGetYammerGroupsActivityGroupCountsPeriodPeriod =
  os.getReportsMicrosoftGraphGetYammerGroupsActivityGroupCountsPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetails =
  os.getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetailsSkipSkipTopTopFilterFilterSkipTokenSkipToken =
  os.getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetailsSkipSkipTopTopFilterFilterSkipTokenSkipToken.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailures =
  os.getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailuresPeriodPeriod =
  os.getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailuresPeriodPeriod.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsMonthlyPrintUsageByPrinter = os.getReportsMonthlyPrintUsageByPrinter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReportsMonthlyPrintUsageByPrinter =
  os.postReportsMonthlyPrintUsageByPrinter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMonthlyPrintUsageByPrinterCount =
  os.getReportsMonthlyPrintUsageByPrinterCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId =
  os.getReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId =
  os.deleteReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId =
  os.patchReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMonthlyPrintUsageByUser = os.getReportsMonthlyPrintUsageByUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReportsMonthlyPrintUsageByUser = os.postReportsMonthlyPrintUsageByUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportsMonthlyPrintUsageByUserCount =
  os.getReportsMonthlyPrintUsageByUserCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsMonthlyPrintUsageByUserPrintUsageByUserId =
  os.getReportsMonthlyPrintUsageByUserPrintUsageByUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportsMonthlyPrintUsageByUserPrintUsageByUserId =
  os.deleteReportsMonthlyPrintUsageByUserPrintUsageByUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReportsMonthlyPrintUsageByUserPrintUsageByUserId =
  os.patchReportsMonthlyPrintUsageByUserPrintUsageByUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsSecurity = os.getReportsSecurity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportsSecurity = os.deleteReportsSecurity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReportsSecurity = os.patchReportsSecurity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsSecurityMicrosoftGraphGetAttackSimulationRepeatOffenders =
  os.getReportsSecurityMicrosoftGraphGetAttackSimulationRepeatOffenders.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsSecurityMicrosoftGraphGetAttackSimulationSimulationUserCoverage =
  os.getReportsSecurityMicrosoftGraphGetAttackSimulationSimulationUserCoverage.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getReportsSecurityMicrosoftGraphGetAttackSimulationTrainingUserCoverage =
  os.getReportsSecurityMicrosoftGraphGetAttackSimulationTrainingUserCoverage.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
