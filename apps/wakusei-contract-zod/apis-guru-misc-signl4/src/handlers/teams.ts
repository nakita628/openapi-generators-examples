import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeams = os.getTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamId = os.getTeamsTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIdAlertReports = os.getTeamsTeamIdAlertReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdAlertReportsFileName = os.getTeamsTeamIdAlertReportsFileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdAlertSettings = os.getTeamsTeamIdAlertSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamsTeamIdAlertSettings = os.postTeamsTeamIdAlertSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdDutyReports = os.getTeamsTeamIdDutyReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdDutyReportsFileName = os.getTeamsTeamIdDutyReportsFileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdDutysummary = os.getTeamsTeamIdDutysummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdEventSources = os.getTeamsTeamIdEventSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdMemberships = os.getTeamsTeamIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamsTeamIdMemberships = os.postTeamsTeamIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamsTeamIdMembershipsResendInviteMail =
  os.postTeamsTeamIdMembershipsResendInviteMail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamsTeamIdMembershipsUserId = os.putTeamsTeamIdMembershipsUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTeamsTeamIdMembershipsUserId = os.deleteTeamsTeamIdMembershipsUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTeamsTeamIdProfile = os.putTeamsTeamIdProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsTeamIdSchedules = os.getTeamsTeamIdSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamsTeamIdSchedules = os.postTeamsTeamIdSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamsTeamIdSchedulesDeleteRange = os.postTeamsTeamIdSchedulesDeleteRange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamsTeamIdSchedulesMultiple = os.postTeamsTeamIdSchedulesMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTeamsTeamIdSchedulesDutyId = os.deleteTeamsTeamIdSchedulesDutyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdSchedulesScheduleId = os.getTeamsTeamIdSchedulesScheduleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTeamsTeamIdSetupProgress = os.getTeamsTeamIdSetupProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
