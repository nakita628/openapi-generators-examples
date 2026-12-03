import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getTeams: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertReports: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertAuditReportFileInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertReportsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, fileName: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AlertSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdAlertSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          filterAction: Schema.optionalKey(AlertFilterActionsSchema),
          filterMode: Schema.optionalKey(AlertFilterModesSchema),
          optOutMode: Schema.optionalKey(TeamCategoryOptOutModesSchema),
          persistentNotificicationMode: Schema.optionalKey(PersistentNotificationModesSchema),
          responseMode: Schema.optionalKey(AlertResponseModesSchema),
          responseTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutyReports: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DutyAuditReportFileInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutyReportsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, fileName: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutysummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, lastTwoDuties: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamDutySummaryInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdEventSources: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSourceEndpointInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMemberships: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(InvitedUserInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          inviterId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          invites: Schema.optionalKey(Schema.NullOr(Schema.Array(UserInviteSchema))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserInvitationResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembershipsResendInviteMail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          inviterId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          userMail: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdMembershipsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          userId: Schema.String,
          requesterUserId: Schema.optionalKey(Schema.String),
          isValid: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
          roleId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdMembershipsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          userId: Schema.String,
          requesterUserId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          UserId: Schema.optionalKey(Schema.String),
          MinDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduleInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          options: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedulesDeleteRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduleInfoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedulesMultiple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.String,
          overrideExisting: Schema.optionalKey(Schema.Boolean),
          body: Schema.Array(ScheduleInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduleInfoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdSchedulesDutyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String, dutyId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedulesScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, scheduleId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSetupProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamSetupProgressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
