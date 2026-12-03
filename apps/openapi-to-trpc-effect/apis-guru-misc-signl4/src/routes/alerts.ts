import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(RaiseAlertInfoSchema))
    .output(Schema.toStandardSchemaV1(AlertInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAcknowledgeAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          categoryIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          maxDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          minDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          scope: Schema.optionalKey(StatusChangeScopeSchema),
          teamIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAcknowledgeMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsCloseAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          categoryIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          maxDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          minDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          scope: Schema.optionalKey(StatusChangeScopeSchema),
          teamIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsCloseMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsPaged: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          userId: Schema.optionalKey(Schema.String),
          alertIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          alertsAfterId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          categoryIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          continuationToken: Schema.optionalKey(PagedResultsPublicContinuationTokenSchema),
          maxCreationDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          minCreationDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          modifiedSince: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          showPersonalHiddenCategories: Schema.optionalKey(Schema.Boolean),
          statusCodes: Schema.optionalKey(AlertStatusCodesSchema),
          teamId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          textToSearch: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OverviewAlertPagedResultsPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsReport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(AlertReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsUndoAcknowledgeMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsUndoCloseMultiple: t.procedure
    .input(Schema.toStandardSchemaV1(ChangeAlertStatusMultipleInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AlertInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdAcknowledge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertId: Schema.String,
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdAnnotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertId: Schema.String,
          annotationType: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          text: Schema.optionalKey(Schema.NullOr(Schema.String)),
          timestamp: Schema.optionalKey(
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
    .output(Schema.toStandardSchemaV1(AlertAnnotationInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAnnotations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertAnnotationInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertAttachmentInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertId: Schema.String,
          attachmentId: Schema.String,
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          scale: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertId: Schema.String,
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdNotifications: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertNotificationInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdOverview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OverviewAlertSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdUndoAcknowledge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertId: Schema.String,
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OverviewAlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdUndoClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertId: Schema.String,
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OverviewAlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
