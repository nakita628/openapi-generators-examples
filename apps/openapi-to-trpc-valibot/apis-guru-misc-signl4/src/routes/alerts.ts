import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          userId: v.string(),
          categoryIds: v.nullable(v.array(v.string())),
          maxDate: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          minDate: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          scope: StatusChangeScopeSchema,
          teamIds: v.nullable(v.array(v.string())),
        }),
      ),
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
      v.partial(
        v.object({
          userId: v.string(),
          categoryIds: v.nullable(v.array(v.string())),
          maxDate: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          minDate: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          scope: StatusChangeScopeSchema,
          teamIds: v.nullable(v.array(v.string())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsCloseMultiple: t.procedure.input(ChangeAlertStatusMultipleInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAlertsPaged: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.string(),
          alertIds: v.nullable(v.array(v.string())),
          alertsAfterId: v.nullable(v.string()),
          categoryIds: v.nullable(v.array(v.string())),
          continuationToken: PagedResultsPublicContinuationTokenSchema,
          maxCreationDate: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          minCreationDate: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          modifiedSince: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          showPersonalHiddenCategories: v.boolean(),
          statusCodes: AlertStatusCodesSchema,
          teamId: v.nullable(v.string()),
          textToSearch: v.nullable(v.string()),
        }),
      ),
    )
    .output(OverviewAlertPagedResultsPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsReport: t.procedure
    .input(v.partial(v.object({ userId: v.string() })))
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
    .input(v.object({ alertId: v.string() }))
    .output(AlertInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdAcknowledge: t.procedure
    .input(
      v.object({
        alertId: v.string(),
        description: v.optional(v.nullable(v.string())),
        userId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(AlertInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdAnnotate: t.procedure
    .input(
      v.object({
        alertId: v.string(),
        annotationType: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        id: v.optional(v.nullable(v.string())),
        text: v.optional(v.nullable(v.string())),
        timestamp: v.optional(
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
    .output(AlertAnnotationInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAnnotations: t.procedure
    .input(v.object({ alertId: v.string() }))
    .output(v.array(AlertAnnotationInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAttachments: t.procedure
    .input(v.object({ alertId: v.string() }))
    .output(v.array(AlertAttachmentInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAttachmentsAttachmentId: t.procedure
    .input(
      v.object({
        alertId: v.string(),
        attachmentId: v.string(),
        width: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        height: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        scale: v.optional(v.boolean(), true),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdClose: t.procedure
    .input(
      v.object({
        alertId: v.string(),
        description: v.optional(v.nullable(v.string())),
        userId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(AlertInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdNotifications: t.procedure
    .input(v.object({ alertId: v.string() }))
    .output(v.array(AlertNotificationInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdOverview: t.procedure
    .input(v.object({ alertId: v.string() }))
    .output(OverviewAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdUndoAcknowledge: t.procedure
    .input(
      v.object({
        alertId: v.string(),
        description: v.optional(v.nullable(v.string())),
        userId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(OverviewAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdUndoClose: t.procedure
    .input(
      v.object({
        alertId: v.string(),
        description: v.optional(v.nullable(v.string())),
        userId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(OverviewAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
