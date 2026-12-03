import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ office_hours_schedule_id: v.string(), id: v.string() }))
    .output(OfficeHoursExceptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: t.procedure
    .input(
      v.object({
        office_hours_schedule_id: v.string(),
        id: v.string(),
        exception_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
            ),
            v.metadata({ examples: ['2026-12-25'] }),
          ),
        ),
        exception_type: v.optional(
          v.pipe(
            v.picklist(['closed', 'custom_hours']),
            v.description('The type of exception.'),
            v.metadata({ examples: ['custom_hours'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional name for the exception.'),
            v.metadata({ examples: ['Christmas Day (reduced hours)'] }),
          ),
        ),
        time_intervals: v.optional(
          v.pipe(
            v.nullable(v.array(OfficeHoursTimeIntervalSchema)),
            v.description(
              "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
            ),
          ),
        ),
        recurring_annually: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the exception repeats every year on the same date.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(OfficeHoursExceptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: t.procedure
    .input(v.object({ office_hours_schedule_id: v.string(), id: v.string() }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['456'] })),
          object: v.pipe(v.string(), v.metadata({ examples: ['office_hours_exception'] })),
          deleted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions: t.procedure
    .input(v.object({ office_hours_schedule_id: v.string() }))
    .output(OfficeHoursExceptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions: t.procedure
    .input(
      v.object({
        office_hours_schedule_id: v.string(),
        exception_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
          ),
          v.metadata({ examples: ['2026-12-25'] }),
        ),
        exception_type: v.pipe(
          v.picklist(['closed', 'custom_hours']),
          v.description('The type of exception.'),
          v.metadata({ examples: ['closed'] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional name for the exception.'),
            v.metadata({ examples: ['Christmas Day'] }),
          ),
        ),
        time_intervals: v.optional(
          v.pipe(
            v.nullable(v.array(OfficeHoursTimeIntervalSchema)),
            v.description(
              "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
            ),
          ),
        ),
        recurring_annually: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the exception repeats every year on the same date.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(OfficeHoursExceptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedulesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(OfficeHoursScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfficeHoursSchedulesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
            ),
            v.metadata({ examples: ['Extended Support Hours'] }),
          ),
        ),
        time_zone_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The IANA time zone the schedule's hours are evaluated in."),
            v.metadata({ examples: ['America/New_York'] }),
          ),
        ),
        time_intervals: v.optional(
          v.pipe(
            v.array(OfficeHoursTimeIntervalSchema),
            v.description(
              "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
            ),
          ),
        ),
      }),
    )
    .output(OfficeHoursScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfficeHoursSchedulesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
          object: v.pipe(v.string(), v.metadata({ examples: ['office_hours_schedule'] })),
          deleted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedules: t.procedure.output(OfficeHoursScheduleListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOfficeHoursSchedules: t.procedure
    .input(CreateOfficeHoursScheduleRequestSchema)
    .output(OfficeHoursScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
