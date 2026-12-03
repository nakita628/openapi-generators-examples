import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AlertAuditReportFileInfoSchema,
  AlertFilterActionsSchema,
  AlertFilterModesSchema,
  AlertResponseModesSchema,
  AlertSettingsSchema,
  DutyAuditReportFileInfoSchema,
  EventSourceEndpointInfoSchema,
  InvitedUserInfoSchema,
  PersistentNotificationModesSchema,
  ScheduleInfoSchema,
  TeamCategoryOptOutModesSchema,
  TeamDutySummaryInfoSchema,
  TeamInfoSchema,
  TeamSetupProgressSchema,
  UserInfoSchema,
  UserInvitationResultSchema,
  UserInviteSchema,
} from '../components'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['Teams'],
    summary: 'Get infos of all teams.',
    successDescription: 'Success',
  })
  .output(z.array(TeamInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}',
    tags: ['Teams'],
    summary: 'Gets infos of a specific team.',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string() }))
  .output(TeamInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdAlertReports = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/alertReports',
    tags: ['Teams'],
    summary: 'Get information about downloadable alert reports',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string() }))
  .output(z.array(AlertAuditReportFileInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdAlertReportsFileName = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/alertReports/{fileName}',
    tags: ['Teams'],
    summary: 'Returns Alert Report',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string(), fileName: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdAlertSettings = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/alertSettings',
    tags: ['Teams'],
    summary: 'Gets alert settings of a specific team.',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string() }))
  .output(AlertSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdAlertSettings = os
  .route({
    method: 'POST',
    path: '/teams/{teamId}/alertSettings',
    tags: ['Teams'],
    summary: 'Sets alert settings of a specific team.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      teamId: z.string(),
      filterAction: AlertFilterActionsSchema.exactOptional(),
      filterMode: AlertFilterModesSchema.exactOptional(),
      optOutMode: TeamCategoryOptOutModesSchema.exactOptional(),
      persistentNotificicationMode: PersistentNotificationModesSchema.exactOptional(),
      responseMode: AlertResponseModesSchema.exactOptional(),
      responseTime: z.int32().exactOptional(),
    }),
  )
  .output(AlertSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdDutyReports = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/dutyReports',
    tags: ['Duties'],
    summary: 'Get Information about downloadable reports',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string() }))
  .output(z.array(DutyAuditReportFileInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdDutyReportsFileName = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/dutyReports/{fileName}',
    tags: ['Duties'],
    summary: 'Download duty report with a specific fileName',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string(), fileName: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdDutysummary = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/dutysummary',
    tags: ['Duties'],
    summary: 'Get duty assistant info for a team',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string(), lastTwoDuties: z.stringbool().exactOptional() }))
  .output(TeamDutySummaryInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdEventSources = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/eventSources',
    tags: ['Teams'],
    summary: 'Gets event sources of a specific team.',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string() }))
  .output(z.array(EventSourceEndpointInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdMemberships = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/memberships',
    tags: ['TeamsMemberships'],
    summary: 'Get all invites of a team.',
    successDescription: 'User invitations are returned.',
  })
  .input(z.object({ teamId: z.string() }))
  .output(z.array(InvitedUserInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdMemberships = os
  .route({
    method: 'POST',
    path: '/teams/{teamId}/memberships',
    tags: ['TeamsMemberships'],
    summary: 'Invite users to a team',
    successDescription: 'User invitation results are returned.',
  })
  .input(
    z.object({
      teamId: z.string(),
      inviterId: z.string().nullable().exactOptional(),
      invites: z.array(UserInviteSchema).nullable().exactOptional(),
    }),
  )
  .output(z.array(UserInvitationResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdMembershipsResendInviteMail = os
  .route({
    method: 'POST',
    path: '/teams/{teamId}/memberships/resendInviteMail',
    tags: ['TeamsMemberships'],
    summary: 'Sends invite email again if an invite exists',
    successDescription: 'Success',
  })
  .input(
    z.object({
      teamId: z.string(),
      inviterId: z.string().nullable().exactOptional(),
      userMail: z.string().nullable().exactOptional(),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamIdMembershipsUserId = os
  .route({
    method: 'PUT',
    path: '/teams/{teamId}/memberships/{userId}',
    tags: ['TeamsMemberships'],
    summary: "Update user's team membership.",
    description:
      "Updates the user's team membership. You can move the user to another team within the subscription\r\nand/or change the user's role.",
    successDescription: 'User was successfully updated.',
  })
  .input(
    z.object({
      teamId: z.string(),
      userId: z.string(),
      requesterUserId: z.string().exactOptional(),
      isValid: z.boolean().meta({ readOnly: true }).exactOptional(),
      roleId: z.string().nullable().exactOptional(),
    }),
  )
  .output(UserInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdMembershipsUserId = os
  .route({
    method: 'DELETE',
    path: '/teams/{teamId}/memberships/{userId}',
    tags: ['TeamsMemberships'],
    summary:
      'Removes a user or invitation from a team, and may delete the user if he is not in any team.',
    successDescription: 'Success message',
  })
  .input(
    z.object({
      teamId: z.string(),
      userId: z.string(),
      requesterUserId: z.string().exactOptional(),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamIdProfile = os
  .route({
    method: 'PUT',
    path: '/teams/{teamId}/profile',
    tags: ['Teams'],
    summary: 'Updates team profile of a team',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string(), name: z.string().nullable().exactOptional() }))
  .output(TeamInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdSchedules = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/schedules',
    tags: ['Duties'],
    summary: 'Returns information about all duties that belong to the team.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      teamId: z.string(),
      UserId: z.string().exactOptional(),
      MinDate: z.iso.datetime({ offset: true }).exactOptional(),
      Limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ScheduleInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdSchedules = os
  .route({
    method: 'POST',
    path: '/teams/{teamId}/schedules',
    tags: ['Duties'],
    summary: 'Create/Update given duty schedule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      teamId: z.string(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      id: z.string().nullable().exactOptional(),
      options: z.int32().exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      userId: z.string().nullable().exactOptional(),
    }),
  )
  .output(ScheduleInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdSchedulesDeleteRange = os
  .route({
    method: 'POST',
    path: '/teams/{teamId}/schedules/deleteRange',
    tags: ['Duties'],
    summary: 'Delete duty schedules in range',
    successDescription: 'Success',
  })
  .input(
    z.object({
      teamId: z.string(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(ScheduleInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdSchedulesMultiple = os
  .route({
    method: 'POST',
    path: '/teams/{teamId}/schedules/multiple',
    tags: ['Duties'],
    summary: 'Save multiple schedules. It is possible to override existing schedules if you wish',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string(), overrideExisting: z.stringbool().exactOptional() }))
  .output(z.array(ScheduleInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTeamIdSchedulesDutyId = os
  .route({
    method: 'DELETE',
    path: '/teams/{teamId}/schedules/{dutyId}',
    tags: ['Duties'],
    summary: 'Delete a specific duty.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string(), dutyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdSchedulesScheduleId = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/schedules/{scheduleId}',
    tags: ['Duties'],
    summary: 'Returns information of the duty schedule with the specified Id.',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string(), scheduleId: z.string() }))
  .output(ScheduleInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdSetupProgress = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/setupProgress',
    tags: ['Teams'],
    summary: 'Gets setup progress of a specific team.',
    successDescription: 'Success',
  })
  .input(z.object({ teamId: z.string() }))
  .output(TeamSetupProgressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
