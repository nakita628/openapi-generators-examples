import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ office_hours_schedule_id: z.string(), id: z.string() }))
    .output(OfficeHoursExceptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: t.procedure
    .input(
      z.object({
        office_hours_schedule_id: z.string(),
        id: z.string(),
        exception_date: z.iso
          .date()
          .meta({
            description:
              'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
            examples: ['2026-12-25'],
          })
          .exactOptional(),
        exception_type: z
          .enum(['closed', 'custom_hours'])
          .meta({ description: 'The type of exception.', examples: ['custom_hours'] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'An optional name for the exception.',
            examples: ['Christmas Day (reduced hours)'],
          })
          .exactOptional(),
        time_intervals: z
          .array(OfficeHoursTimeIntervalSchema)
          .nullable()
          .meta({
            description:
              "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
          })
          .exactOptional(),
        recurring_annually: z
          .boolean()
          .meta({
            description: 'Whether the exception repeats every year on the same date.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(OfficeHoursExceptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: t.procedure
    .input(z.object({ office_hours_schedule_id: z.string(), id: z.string() }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['456'] })
          .exactOptional(),
        object: z
          .string()
          .meta({ examples: ['office_hours_exception'] })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions: t.procedure
    .input(z.object({ office_hours_schedule_id: z.string() }))
    .output(OfficeHoursExceptionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions: t.procedure
    .input(
      z.object({
        office_hours_schedule_id: z.string(),
        exception_date: z.iso
          .date()
          .meta({
            description:
              'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
            examples: ['2026-12-25'],
          }),
        exception_type: z
          .enum(['closed', 'custom_hours'])
          .meta({ description: 'The type of exception.', examples: ['closed'] }),
        name: z
          .string()
          .meta({ description: 'An optional name for the exception.', examples: ['Christmas Day'] })
          .exactOptional(),
        time_intervals: z
          .array(OfficeHoursTimeIntervalSchema)
          .nullable()
          .meta({
            description:
              "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
          })
          .exactOptional(),
        recurring_annually: z
          .boolean()
          .meta({
            description: 'Whether the exception repeats every year on the same date.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(OfficeHoursExceptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficeHoursSchedulesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(OfficeHoursScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfficeHoursSchedulesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .meta({
            description:
              "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
            examples: ['Extended Support Hours'],
          })
          .exactOptional(),
        time_zone_name: z
          .string()
          .meta({
            description: "The IANA time zone the schedule's hours are evaluated in.",
            examples: ['America/New_York'],
          })
          .exactOptional(),
        time_intervals: z
          .array(OfficeHoursTimeIntervalSchema)
          .meta({
            description:
              "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
          })
          .exactOptional(),
      }),
    )
    .output(OfficeHoursScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfficeHoursSchedulesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['123'] })
          .exactOptional(),
        object: z
          .string()
          .meta({ examples: ['office_hours_schedule'] })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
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
