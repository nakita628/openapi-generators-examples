import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1StatisticsList = os.getApiV1StatisticsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Statistics = os.getApiV1Statistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1StatisticsTelemetry = os.postApiV1StatisticsTelemetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1EngagementDashboardUsersNewUsers =
  os.getApiV1EngagementDashboardUsersNewUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1EngagementDashboardUsersActiveUsers =
  os.getApiV1EngagementDashboardUsersActiveUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeek =
  os.getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeek.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1EngagementDashboardUsersChatBusierHourlyData =
  os.getApiV1EngagementDashboardUsersChatBusierHourlyData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1EngagementDashboardUsersChatBusierWeeklyData =
  os.getApiV1EngagementDashboardUsersChatBusierWeeklyData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1EngagementDashboardMessagesMessagesSent =
  os.getApiV1EngagementDashboardMessagesMessagesSent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1EngagementDashboardMessagesOrigin =
  os.getApiV1EngagementDashboardMessagesOrigin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1EngagementDashboardMessagesTopFivePopularChannels =
  os.getApiV1EngagementDashboardMessagesTopFivePopularChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1EngagementDashboardChannelsList =
  os.getApiV1EngagementDashboardChannelsList.handler(async ({ input }) => { throw new Error('Not implemented') })
