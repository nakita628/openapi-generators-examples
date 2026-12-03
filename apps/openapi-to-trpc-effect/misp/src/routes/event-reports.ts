import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DistributionLevelIdSchema,
  EventIdSchema,
  EventReportIdSchema,
  EventReportNameSchema,
  EventReportSchema,
  EventReportValueSchema,
  NullableTimestampSchema,
  SharingGroupIdSchema,
  SoftDeletedFlagSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const eventReportsRouter = t.router({
  getEventReportsViewEventReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EventReport: Schema.optionalKey(EventReportSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsAddEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Union([EventIdSchema, UUIDSchema]),
          uuid: Schema.optionalKey(UUIDSchema),
          event_id: Schema.optionalKey(EventIdSchema),
          name: Schema.optionalKey(EventReportNameSchema),
          content: Schema.optionalKey(EventReportValueSchema),
          distribution: Schema.optionalKey(DistributionLevelIdSchema),
          sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
          timestamp: Schema.optionalKey(NullableTimestampSchema),
          deleted: Schema.optionalKey(SoftDeletedFlagSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EventReport: Schema.optionalKey(EventReportSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsEditEventReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EventReport: Schema.optionalKey(EventReportSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsDeleteEventReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the event was successfully deleted, `false` if it failed',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: '`true` if the event was successfully deleted, `false` if it failed',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Event report 1 soft deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Event Report 1 could not be soft deleted. Reasons: Errors'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/delete/1'] }),
          ),
          errors: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Only present if an error occurred when deleting the event',
              jsonSchemaExamples: ['Event Report was not deleted.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsDeleteEventReportIdHardDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]),
          hardDelete: Schema.Literals(['0', '1']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the event was successfully deleted, `false` if it failed',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: '`true` if the event was successfully deleted, `false` if it failed',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Event report 1 soft deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Event Report 1 could not be soft deleted. Reasons: Errors'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/delete/1'] }),
          ),
          errors: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Only present if an error occurred when deleting the event',
              jsonSchemaExamples: ['Event Report was not deleted.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsRestoreEventReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventReportId: Schema.Union([EventReportIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the event was successfully deleted, `false` if it failed',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: '`true` if the event was successfully deleted, `false` if it failed',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Event report 1 restored.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Event Report 1 could not be restored. Reasons: Errors'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/restore/1'] }),
          ),
          errors: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Only present if an error occurred when deleting the event',
              jsonSchemaExamples: ['Event Report was not restored.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventReportsIndex: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ EventReport: Schema.optionalKey(EventReportSchema) })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventReportsImportReportFromUrlEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Union([EventIdSchema, UUIDSchema]),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://domain.example/blogpost/123.pdf'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '`true` if the event report was successfully created, `false` if it failed',
            }),
          ),
          success: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                '`true` if the event report was successfully created, `false` if it failed',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Event report imported'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Report downloaded and created'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/eventReport/importReportFromUrl/1'] }),
          ),
          errors: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Only present if an error occurred when deleting the event',
              jsonSchemaExamples: [
                'Could not fetch report from URL. Fetcher module not enabled or could not download the page',
              ],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
