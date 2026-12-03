import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AlertAnnotationInfoSchema,
  AlertAttachmentInfoSchema,
  AlertInfoSchema,
  AlertNotificationInfoSchema,
  AlertReportSchema,
  AlertStatusCodesSchema,
  ChangeAlertStatusMultipleInfoSchema,
  OverviewAlertPagedResultsPublicSchema,
  OverviewAlertSchema,
  PagedResultsPublicContinuationTokenSchema,
  RaiseAlertInfoSchema,
  StatusChangeScopeSchema,
} from '../components'

const t = initTRPC.create()

export const alertsRouter = t.router({
  postAlerts: t.procedure
    .input(RaiseAlertInfoSchema)
    .output(AlertInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAcknowledgeAll: t.procedure
    .input(
      z.object({
        userId: z.string().exactOptional(),
        categoryIds: z.array(z.string()).nullable().exactOptional(),
        maxDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        minDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        scope: StatusChangeScopeSchema.exactOptional(),
        teamIds: z.array(z.string()).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAcknowledgeMultiple: t.procedure
    .input(ChangeAlertStatusMultipleInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsCloseAll: t.procedure
    .input(
      z.object({
        userId: z.string().exactOptional(),
        categoryIds: z.array(z.string()).nullable().exactOptional(),
        maxDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        minDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        scope: StatusChangeScopeSchema.exactOptional(),
        teamIds: z.array(z.string()).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsCloseMultiple: t.procedure.input(ChangeAlertStatusMultipleInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAlertsPaged: t.procedure
    .input(
      z.object({
        maxResults: z.int32().exactOptional(),
        userId: z.string().exactOptional(),
        alertIds: z.array(z.string()).nullable().exactOptional(),
        alertsAfterId: z.string().nullable().exactOptional(),
        categoryIds: z.array(z.string()).nullable().exactOptional(),
        continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
        maxCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        minCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        modifiedSince: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        showPersonalHiddenCategories: z.boolean().exactOptional(),
        statusCodes: AlertStatusCodesSchema.exactOptional(),
        teamId: z.string().nullable().exactOptional(),
        textToSearch: z.string().nullable().exactOptional(),
      }),
    )
    .output(OverviewAlertPagedResultsPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsReport: t.procedure
    .input(z.object({ userId: z.string().exactOptional() }))
    .output(AlertReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsUndoAcknowledgeMultiple: t.procedure
    .input(ChangeAlertStatusMultipleInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsUndoCloseMultiple: t.procedure
    .input(ChangeAlertStatusMultipleInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertId: t.procedure
    .input(z.object({ alertId: z.string() }))
    .output(AlertInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdAcknowledge: t.procedure
    .input(
      z.object({
        alertId: z.string(),
        description: z.string().nullable().exactOptional(),
        userId: z.string().nullable().exactOptional(),
      }),
    )
    .output(AlertInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdAnnotate: t.procedure
    .input(
      z.object({
        alertId: z.string(),
        annotationType: z.int32().exactOptional(),
        id: z.string().nullable().exactOptional(),
        text: z.string().nullable().exactOptional(),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        userId: z.string().nullable().exactOptional(),
      }),
    )
    .output(AlertAnnotationInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAnnotations: t.procedure
    .input(z.object({ alertId: z.string() }))
    .output(z.array(AlertAnnotationInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAttachments: t.procedure
    .input(z.object({ alertId: z.string() }))
    .output(z.array(AlertAttachmentInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAttachmentsAttachmentId: t.procedure
    .input(
      z.object({
        alertId: z.string(),
        attachmentId: z.string(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
        scale: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdClose: t.procedure
    .input(
      z.object({
        alertId: z.string(),
        description: z.string().nullable().exactOptional(),
        userId: z.string().nullable().exactOptional(),
      }),
    )
    .output(AlertInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdNotifications: t.procedure
    .input(z.object({ alertId: z.string() }))
    .output(z.array(AlertNotificationInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdOverview: t.procedure
    .input(z.object({ alertId: z.string() }))
    .output(OverviewAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdUndoAcknowledge: t.procedure
    .input(
      z.object({
        alertId: z.string(),
        description: z.string().nullable().exactOptional(),
        userId: z.string().nullable().exactOptional(),
      }),
    )
    .output(OverviewAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdUndoClose: t.procedure
    .input(
      z.object({
        alertId: z.string(),
        description: z.string().nullable().exactOptional(),
        userId: z.string().nullable().exactOptional(),
      }),
    )
    .output(OverviewAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
