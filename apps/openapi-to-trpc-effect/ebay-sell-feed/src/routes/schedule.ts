import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateUserScheduleRequestSchema,
  UserScheduleCollectionSchema,
  UserScheduleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scheduleRouter = t.router({
  getSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_type: Schema.String,
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserScheduleCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateUserScheduleRequestSchema.annotate({
          description:
            'In the request payload: <strong>feedType</strong> and <strong>scheduleTemplateId</strong> are required; <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduleScheduleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserScheduleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScheduleScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule_id: Schema.String,
          preferredTriggerDayOfMonth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the actual number of days in the month. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Minimum: </b>1<b><br /><br /><b>Maximum: </b>31',
            }),
          ),
          preferredTriggerDayOfWeek: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
            }),
          ),
          preferredTriggerHour: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The preferred two-digit hour of the day to trigger the schedule. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<code> 11Z</code><br /><br /><b>Minimum: </b><code>00Z</code><b><br /><br /><b>Maximum: </b><code>23Z</code>',
            }),
          ),
          scheduleEndDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp on which the schedule (report generation) ends. After this date, the schedule status becomes <code>INACTIVE</code>. <br /><br />Use this field, if available, to end the schedule in the future. This value must be later than <strong>scheduleStartDate</strong> (if supplied). This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents UTC October 10, 2021 at 10:00 AM:<br /><code> 2021-10-10T10Z</code>',
            }),
          ),
          scheduleName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The schedule name assigned by the user for the created schedule.',
            }),
          ),
          scheduleStartDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp to start generating the report. After this timestamp, the schedule status becomes active until either the <strong>scheduleEndDate</strong> occurs or the <strong>scheduleTemplateId</strong> becomes inactive. <br /><br />Use this field, if available, to start the schedule in the future but before the <strong>scheduleEndDate</strong> (if supplied). This field is available as specified by the template <strong>(scheduleTemplateId)</strong>.  The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents a schedule start date of UTC October 01, 2020 at 12:00 PM:<br /><code> 2020-01-01T12Z</code>',
            }),
          ),
          schemaVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The schema version of the feedType for the schedule. This field is required if the <strong>feedType</strong> has a schema version. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduleScheduleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduleScheduleIdDownloadResultFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
