import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateUserScheduleRequestSchema,
  UserScheduleCollectionSchema,
  UserScheduleResponseSchema,
} from '../components'

export const getSchedule = os
  .route({
    method: 'GET',
    path: '/schedule',
    tags: ['schedule'],
    description:
      'This method retrieves an array containing the details and status of all schedules based on the specified <strong>feed_type</strong>. Use this method to find a schedule if you do not know the <strong>schedule_id</strong>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      feed_type: v.string(),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(UserScheduleCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchedule = os
  .route({
    method: 'POST',
    path: '/schedule',
    tags: ['schedule'],
    description:
      'This method creates a schedule, which is a subscription to the specified schedule template. A schedule periodically generates a report for the <strong>feedType</strong> specified by the template. Specify the same <strong>feedType</strong> as the <strong>feedType</strong> of the associated schedule template. When creating the schedule, if available from the template, you can specify a preferred trigger hour, day of the week, or day of the month. These and other fields are conditionally available as specified by the template.<p> <span class="tablenote"><strong>Note:</strong> Make sure to include all fields required by the schedule template (<strong>scheduleTemplateId</strong>). Call the <strong>getScheduleTemplate</strong> method (or the <strong>getScheduleTemplates</strong> method), to find out which fields are required or optional. If a field is optional and a default value is provided by the template, the default value will be used if omitted from the payload.</span></p>A successful call returns the location response header containing the <strong>getSchedule</strong> call URI to retrieve the schedule you just created. The URL includes the eBay-assigned schedule ID, which you can use to reference the schedule task. <br /><br />To retrieve the details of the create schedule task, use the <strong>getSchedule</strong> method for a single schedule ID or the <strong>getSchedules</strong> method to retrieve all schedule details for the specified <strong>feed_type</strong>. The number of schedules for each feedType is limited. Error code 160031 is returned when you have reached this maximum.<p> <span class="tablenote"><strong>Note:</strong> Except for schedules with a HALF-HOUR frequency, all schedules will ideally run at the start of each hour (\'00\' minutes). Actual start time may vary time may vary due to load and other factors.</span></p>',
    successStatus: 201,
  })
  .input(CreateUserScheduleRequestSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduleScheduleId = os
  .route({
    method: 'GET',
    path: '/schedule/{schedule_id}',
    tags: ['schedule'],
    description:
      'This method retrieves schedule details and status of the specified schedule. Specify the schedule to retrieve using the <strong>schedule_id</strong>. Use the <strong>getSchedules</strong> method to find a schedule if you do not know the <strong>schedule_id</strong>.',
    successDescription: 'Success',
  })
  .input(v.object({ schedule_id: v.string() }))
  .output(UserScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScheduleScheduleId = os
  .route({
    method: 'PUT',
    path: '/schedule/{schedule_id}',
    tags: ['schedule'],
    description:
      'This method updates an existing schedule. Specify the schedule to update using the <strong>schedule_id</strong> path parameter. If the schedule template has changed after the schedule was created or updated, the input will be validated using the changed template.<p> <span class="tablenote"><strong>Note:</strong> Make sure to include all fields required by the schedule template (<strong>scheduleTemplateId</strong>). Call the <strong>getScheduleTemplate</strong> method (or the <strong>getScheduleTemplates</strong> method), to find out which fields are required or optional. If you do not know the <strong>scheduleTemplateId</strong>, call the <strong>getSchedule</strong> method to find out.</span></p>',
    successStatus: 204,
  })
  .input(
    v.object({
      schedule_id: v.string(),
      preferredTriggerDayOfMonth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The preferred day of the month to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for monthly schedules. The last day of the month is used for numbers larger than the actual number of days in the month. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Minimum: </b>1<b><br /><br /><b>Maximum: </b>31',
          ),
        ),
      ),
      preferredTriggerDayOfWeek: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The preferred day of the week to trigger the schedule. This field can be used with <strong>preferredTriggerHour</strong> for weekly schedules. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/feed/types/api:DayOfWeekEnum'>eBay API documentation</a>",
          ),
        ),
      ),
      preferredTriggerHour: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The preferred two-digit hour of the day to trigger the schedule. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value. <br /><br /><b>Format:</b> UTC <code>hhZ</code><br /><br />For example, the following represents 11:00 am UTC:<code> 11Z</code><br /><br /><b>Minimum: </b><code>00Z</code><b><br /><br /><b>Maximum: </b><code>23Z</code>',
          ),
        ),
      ),
      scheduleEndDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The timestamp on which the schedule (report generation) ends. After this date, the schedule status becomes <code>INACTIVE</code>. <br /><br />Use this field, if available, to end the schedule in the future. This value must be later than <strong>scheduleStartDate</strong> (if supplied). This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents UTC October 10, 2021 at 10:00 AM:<br /><code> 2021-10-10T10Z</code>',
          ),
        ),
      ),
      scheduleName: v.optional(
        v.pipe(
          v.string(),
          v.description('The schedule name assigned by the user for the created schedule.'),
        ),
      ),
      scheduleStartDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The timestamp to start generating the report. After this timestamp, the schedule status becomes active until either the <strong>scheduleEndDate</strong> occurs or the <strong>scheduleTemplateId</strong> becomes inactive. <br /><br />Use this field, if available, to start the schedule in the future but before the <strong>scheduleEndDate</strong> (if supplied). This field is available as specified by the template <strong>(scheduleTemplateId)</strong>.  The template can specify this field as optional or required, and optionally provides a default value.<br /><br /><b>Format:</b> UTC <code>yyyy-MM-dd<strong>T</strong>HH<strong>Z</strong></code><br /><br />For example, the following represents a schedule start date of UTC October 01, 2020 at 12:00 PM:<br /><code> 2020-01-01T12Z</code>',
          ),
        ),
      ),
      schemaVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The schema version of the feedType for the schedule. This field is required if the <strong>feedType</strong> has a schema version. <br /><br />This field is available as specified by the template (<strong>scheduleTemplateId</strong>). The template can specify this field as optional or required, and optionally provides a default value.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScheduleScheduleId = os
  .route({
    method: 'DELETE',
    path: '/schedule/{schedule_id}',
    tags: ['schedule'],
    description:
      'This method deletes an existing schedule. Specify the schedule to delete using the <strong>schedule_id</strong> path parameter.',
    successStatus: 204,
  })
  .input(v.object({ schedule_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduleScheduleIdDownloadResultFile = os
  .route({
    method: 'GET',
    path: '/schedule/{schedule_id}/download_result_file',
    tags: ['schedule'],
    description:
      'This method downloads the latest result file generated by the schedule. The response of this call is a compressed or uncompressed CSV, XML, or JSON file, with the applicable file extension (for example: csv.gz). Specify the <strong>schedule_id</strong> path parameter to download its last generated file.',
    successDescription: 'Success',
  })
  .input(v.object({ schedule_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
