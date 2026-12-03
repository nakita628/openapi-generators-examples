import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(TeamInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}',
    tags: ['Teams'],
    summary: 'Gets infos of a specific team.',
    successDescription: 'Success',
  })
  .input(v.object({ teamId: v.string() }))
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
  .input(v.object({ teamId: v.string() }))
  .output(v.array(AlertAuditReportFileInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdAlertReportsFileName = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/alertReports/{fileName}',
    tags: ['Teams'],
    summary: 'Returns Alert Report',
    successDescription: 'Success',
  })
  .input(v.object({ teamId: v.string(), fileName: v.string() }))
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdAlertSettings = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/alertSettings',
    tags: ['Teams'],
    summary: 'Gets alert settings of a specific team.',
    successDescription: 'Success',
  })
  .input(v.object({ teamId: v.string() }))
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
    v.object({
      teamId: v.string(),
      filterAction: v.optional(AlertFilterActionsSchema),
      filterMode: v.optional(AlertFilterModesSchema),
      optOutMode: v.optional(TeamCategoryOptOutModesSchema),
      persistentNotificicationMode: v.optional(PersistentNotificationModesSchema),
      responseMode: v.optional(AlertResponseModesSchema),
      responseTime: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
  .input(v.object({ teamId: v.string() }))
  .output(v.array(DutyAuditReportFileInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdDutyReportsFileName = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/dutyReports/{fileName}',
    tags: ['Duties'],
    summary: 'Download duty report with a specific fileName',
    successDescription: 'Success',
  })
  .input(v.object({ teamId: v.string(), fileName: v.string() }))
  .output(v.file())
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
    v.object({
      teamId: v.string(),
      lastTwoDuties: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(v.object({ teamId: v.string() }))
  .output(v.array(EventSourceEndpointInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdMemberships = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/memberships',
    tags: ['TeamsMemberships'],
    summary: 'Get all invites of a team.',
    successDescription: 'User invitations are returned.',
  })
  .input(v.object({ teamId: v.string() }))
  .output(v.array(InvitedUserInfoSchema))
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
    v.object({
      teamId: v.string(),
      inviterId: v.optional(v.nullable(v.string())),
      invites: v.optional(v.nullable(v.array(UserInviteSchema))),
    }),
  )
  .output(v.array(UserInvitationResultSchema))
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
    v.object({
      teamId: v.string(),
      inviterId: v.optional(v.nullable(v.string())),
      userMail: v.optional(v.nullable(v.string())),
    }),
  )
  .output(v.string())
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
    v.object({
      teamId: v.string(),
      userId: v.string(),
      requesterUserId: v.optional(v.string()),
      isValid: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      roleId: v.optional(v.nullable(v.string())),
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
    v.object({ teamId: v.string(), userId: v.string(), requesterUserId: v.optional(v.string()) }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsTeamIdProfile = os
  .route({
    method: 'PUT',
    path: '/teams/{teamId}/profile',
    tags: ['Teams'],
    summary: 'Updates team profile of a team',
    successDescription: 'Success',
  })
  .input(v.object({ teamId: v.string(), name: v.optional(v.nullable(v.string())) }))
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
    v.object({
      teamId: v.string(),
      UserId: v.optional(v.string()),
      MinDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(ScheduleInfoSchema))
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
    v.object({
      teamId: v.string(),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: v.optional(v.nullable(v.string())),
      options: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      userId: v.optional(v.nullable(v.string())),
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
    v.object({
      teamId: v.string(),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(ScheduleInfoSchema))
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
    v.object({
      teamId: v.string(),
      overrideExisting: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(ScheduleInfoSchema))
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
  .input(v.object({ teamId: v.string(), dutyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdSchedulesScheduleId = os
  .route({
    method: 'GET',
    path: '/teams/{teamId}/schedules/{scheduleId}',
    tags: ['Duties'],
    summary: 'Returns information of the duty schedule with the specified Id.',
    successDescription: 'Success',
  })
  .input(v.object({ teamId: v.string(), scheduleId: v.string() }))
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
  .input(v.object({ teamId: v.string() }))
  .output(TeamSetupProgressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
