import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure.output(z.array(TeamInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamId: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(TeamInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertReports: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(z.array(AlertAuditReportFileInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertReportsFileName: t.procedure
    .input(z.object({ teamId: z.string(), fileName: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertSettings: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(AlertSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdAlertSettings: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutyReports: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(z.array(DutyAuditReportFileInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutyReportsFileName: t.procedure
    .input(z.object({ teamId: z.string(), fileName: z.string() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutysummary: t.procedure
    .input(z.object({ teamId: z.string(), lastTwoDuties: z.boolean().exactOptional() }))
    .output(TeamDutySummaryInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdEventSources: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(z.array(EventSourceEndpointInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMemberships: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(z.array(InvitedUserInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMemberships: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        inviterId: z.string().nullable().exactOptional(),
        invites: z.array(UserInviteSchema).nullable().exactOptional(),
      }),
    )
    .output(z.array(UserInvitationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembershipsResendInviteMail: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        inviterId: z.string().nullable().exactOptional(),
        userMail: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdMembershipsUserId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdMembershipsUserId: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        userId: z.string(),
        requesterUserId: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdProfile: t.procedure
    .input(z.object({ teamId: z.string(), name: z.string().nullable().exactOptional() }))
    .output(TeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedules: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        UserId: z.string().exactOptional(),
        MinDate: z.iso.datetime({ offset: true }).exactOptional(),
        Limit: z.int32().exactOptional(),
      }),
    )
    .output(z.array(ScheduleInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedules: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedulesDeleteRange: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(ScheduleInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedulesMultiple: t.procedure
    .input(
      z.object({
        teamId: z.string(),
        overrideExisting: z.boolean().exactOptional(),
        body: z.array(ScheduleInfoSchema),
      }),
    )
    .output(z.array(ScheduleInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdSchedulesDutyId: t.procedure
    .input(z.object({ teamId: z.string(), dutyId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedulesScheduleId: t.procedure
    .input(z.object({ teamId: z.string(), scheduleId: z.string() }))
    .output(ScheduleInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSetupProgress: t.procedure
    .input(z.object({ teamId: z.string() }))
    .output(TeamSetupProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
