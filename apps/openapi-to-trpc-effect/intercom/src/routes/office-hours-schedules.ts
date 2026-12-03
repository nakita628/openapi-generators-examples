import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateOfficeHoursScheduleRequestSchema,
  OfficeHoursExceptionListSchema,
  OfficeHoursExceptionSchema,
  OfficeHoursScheduleListSchema,
  OfficeHoursScheduleSchema,
  OfficeHoursTimeIntervalSchema,
} from '../components'

const t = initTRPC.create()

export const officeHoursSchedulesRouter = t.router({
  getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfficeHoursExceptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office_hours_schedule_id: Schema.String,
          id: Schema.String,
          exception_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
              jsonSchemaExamples: ['2026-12-25'],
            }),
          ),
          exception_type: Schema.optionalKey(
            Schema.Literals(['closed', 'custom_hours']).annotate({
              description: 'The type of exception.',
              jsonSchemaExamples: ['custom_hours'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional name for the exception.',
              jsonSchemaExamples: ['Christmas Day (reduced hours)'],
            }),
          ),
          time_intervals: Schema.optionalKey(
            Schema.NullOr(Schema.Array(OfficeHoursTimeIntervalSchema)).annotate({
              description:
                "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
            }),
          ),
          recurring_annually: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the exception repeats every year on the same date.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfficeHoursExceptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['456'] })),
          object: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['office_hours_exception'] }),
          ),
          deleted: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ office_hours_schedule_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OfficeHoursExceptionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office_hours_schedule_id: Schema.String,
          exception_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description:
              'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
            jsonSchemaExamples: ['2026-12-25'],
          }),
          exception_type: Schema.Literals(['closed', 'custom_hours']).annotate({
            description: 'The type of exception.',
            jsonSchemaExamples: ['closed'],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional name for the exception.',
              jsonSchemaExamples: ['Christmas Day'],
            }),
          ),
          time_intervals: Schema.optionalKey(
            Schema.NullOr(Schema.Array(OfficeHoursTimeIntervalSchema)).annotate({
              description:
                "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
            }),
          ),
          recurring_annually: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the exception repeats every year on the same date.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfficeHoursExceptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OfficeHoursScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfficeHoursSchedulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
              jsonSchemaExamples: ['Extended Support Hours'],
            }),
          ),
          time_zone_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The IANA time zone the schedule's hours are evaluated in.",
              jsonSchemaExamples: ['America/New_York'],
            }),
          ),
          time_intervals: Schema.optionalKey(
            Schema.Array(OfficeHoursTimeIntervalSchema).annotate({
              description:
                "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfficeHoursScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfficeHoursSchedulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123'] })),
          object: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['office_hours_schedule'] }),
          ),
          deleted: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedules: t.procedure
    .output(Schema.toStandardSchemaV1(OfficeHoursScheduleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfficeHoursSchedules: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOfficeHoursScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(OfficeHoursScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
