import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure.output(v.array(TeamInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamId: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(TeamInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertReports: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(v.array(AlertAuditReportFileInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertReportsFileName: t.procedure
    .input(v.object({ teamId: v.string(), fileName: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertSettings: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(AlertSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdAlertSettings: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutyReports: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(v.array(DutyAuditReportFileInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutyReportsFileName: t.procedure
    .input(v.object({ teamId: v.string(), fileName: v.string() }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutysummary: t.procedure
    .input(v.object({ teamId: v.string(), lastTwoDuties: v.optional(v.boolean()) }))
    .output(TeamDutySummaryInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdEventSources: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(v.array(EventSourceEndpointInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMemberships: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(v.array(InvitedUserInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMemberships: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        inviterId: v.optional(v.nullable(v.string())),
        invites: v.optional(v.nullable(v.array(UserInviteSchema))),
      }),
    )
    .output(v.array(UserInvitationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembershipsResendInviteMail: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        inviterId: v.optional(v.nullable(v.string())),
        userMail: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdMembershipsUserId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdMembershipsUserId: t.procedure
    .input(
      v.object({ teamId: v.string(), userId: v.string(), requesterUserId: v.optional(v.string()) }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdProfile: t.procedure
    .input(v.object({ teamId: v.string(), name: v.optional(v.nullable(v.string())) }))
    .output(TeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedules: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(ScheduleInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedules: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedulesDeleteRange: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedulesMultiple: t.procedure
    .input(
      v.object({
        teamId: v.string(),
        overrideExisting: v.optional(v.boolean()),
        body: v.array(ScheduleInfoSchema),
      }),
    )
    .output(v.array(ScheduleInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdSchedulesDutyId: t.procedure
    .input(v.object({ teamId: v.string(), dutyId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedulesScheduleId: t.procedure
    .input(v.object({ teamId: v.string(), scheduleId: v.string() }))
    .output(ScheduleInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSetupProgress: t.procedure
    .input(v.object({ teamId: v.string() }))
    .output(TeamSetupProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
