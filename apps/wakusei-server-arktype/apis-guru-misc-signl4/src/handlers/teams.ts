import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(TeamInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}',
    tags: ['Teams'],
    summary: 'Gets infos of a specific team.',
    successDescription: 'Success',
  })
  .input(type({ teamId: type('string') }))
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
  .input(type({ teamId: type('string') }))
  .output(type(AlertAuditReportFileInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdAlertReportsFileName = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/alertReports/{fileName}',
    tags: ['Teams'],
    summary: 'Returns Alert Report',
    successDescription: 'Success',
  })
  .input(type({ teamId: type('string'), fileName: type('string') }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdAlertSettings = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/alertSettings',
    tags: ['Teams'],
    summary: 'Gets alert settings of a specific team.',
    successDescription: 'Success',
  })
  .input(type({ teamId: type('string') }))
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
    type({
      teamId: type('string'),
      'filterAction?': AlertFilterActionsSchema,
      'filterMode?': AlertFilterModesSchema,
      'optOutMode?': TeamCategoryOptOutModesSchema,
      'persistentNotificicationMode?': PersistentNotificationModesSchema,
      'responseMode?': AlertResponseModesSchema,
      'responseTime?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ teamId: type('string') }))
  .output(type(DutyAuditReportFileInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdDutyReportsFileName = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/dutyReports/{fileName}',
    tags: ['Duties'],
    summary: 'Download duty report with a specific fileName',
    successDescription: 'Success',
  })
  .input(type({ teamId: type('string'), fileName: type('string') }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdDutysummary = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/dutysummary',
    tags: ['Duties'],
    summary: 'Get duty assistant info for a team',
    successDescription: 'Success',
  })
  .input(
    type({
      teamId: type('string'),
      'lastTwoDuties?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
  .input(type({ teamId: type('string') }))
  .output(type(EventSourceEndpointInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdMemberships = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/memberships',
    tags: ['TeamsMemberships'],
    summary: 'Get all invites of a team.',
    successDescription: 'User invitations are returned.',
  })
  .input(type({ teamId: type('string') }))
  .output(type(InvitedUserInfoSchema).array())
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
    type({
      teamId: type('string'),
      'inviterId?': type('string | null'),
      'invites?': type(type(UserInviteSchema).array()).or('null'),
    }),
  )
  .output(type(UserInvitationResultSchema).array())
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
    type({
      teamId: type('string'),
      'inviterId?': type('string | null'),
      'userMail?': type('string | null'),
    }),
  )
  .output(type('string'))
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
    type({
      teamId: type('string'),
      userId: type('string'),
      'requesterUserId?': type('string'),
      'isValid?': type('boolean'),
      'roleId?': type('string | null'),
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
    type({ teamId: type('string'), userId: type('string'), 'requesterUserId?': type('string') }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamIdProfile = os
  .route({
    method: 'PUT',
    path: '/teams/{teamId}/profile',
    tags: ['Teams'],
    summary: 'Updates team profile of a team',
    successDescription: 'Success',
  })
  .input(type({ teamId: type('string'), 'name?': type('string | null') }))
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
    type({
      teamId: type('string'),
      'UserId?': type('string'),
      'MinDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ScheduleInfoSchema).array())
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
    type({
      teamId: type('string'),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': type('string | null'),
      'options?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'userId?': type('string | null'),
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
    type({
      teamId: type('string'),
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(type(ScheduleInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTeamIdSchedulesMultiple = os
  .route({
    method: 'POST',
    path: '/teams/{teamId}/schedules/multiple',
    tags: ['Duties'],
    summary: 'Save multiple schedules. It is possible to override existing schedules if you wish',
    successDescription: 'Success',
  })
  .input(
    type({
      teamId: type('string'),
      'overrideExisting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(ScheduleInfoSchema).array())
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
  .input(type({ teamId: type('string'), dutyId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdSchedulesScheduleId = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/schedules/{scheduleId}',
    tags: ['Duties'],
    summary: 'Returns information of the duty schedule with the specified Id.',
    successDescription: 'Success',
  })
  .input(type({ teamId: type('string'), scheduleId: type('string') }))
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
  .input(type({ teamId: type('string') }))
  .output(TeamSetupProgressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
