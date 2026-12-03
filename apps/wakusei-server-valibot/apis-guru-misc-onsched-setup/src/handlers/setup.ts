import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddressInputModelSchema,
  AddressUpdateModelSchema,
  AppointmentListViewModelSchema,
  AppointmentReminderViewModelSchema,
  AppointmentRemindersInputModelSchema,
  AppointmentViewModelSchema,
  AuthorizedCompanyListViewModelSchema,
  AvailabilityInputModelSchema,
  BusinessDefaultsUpdateModelSchema,
  BusinessHoursUpdateModelSchema,
  BusinessPermissionListViewModelSchema,
  BusinessServiceListViewModelSchema,
  BusinessServiceViewModelSchema,
  BusinessUserInputModelSchema,
  BusinessUserListViewModelSchema,
  BusinessUserViewModelSchema,
  CalendarAuthViewModelSchema,
  CalendarBlockListViewModelSchema,
  CalendarBlockViewModelSchema,
  CompanyDomainInputModelSchema,
  CompanyDomainListViewModelSchema,
  CompanyDomainViewModelSchema,
  CompanyInputModelSchema,
  CompanyUpdateModelSchema,
  CompanyViewModelSchema,
  ContactInputModelSchema,
  ContactUpdateModelSchema,
  ContentResultSchema,
  CustomFieldInputModelSchema,
  CustomFieldUpdateModelSchema,
  CustomerListViewModelSchema,
  CustomerPrivacyViewModelSchema,
  CustomerViewModelSchema,
  EmailTemplateListViewModelSchema,
  GoogleServiceAccountCredsSchema,
  LocationInputModelSchema,
  LocationListViewModelSchema,
  LocationViewModelSchema,
  LocationsInputModelSchema,
  MasterEmailTemplateSettingsViewModelSchema,
  MasterTemplateSettingsInputModelSchema,
  OnlineSettingsUpdateModelSchema,
  RegionInputModelSchema,
  RegionListViewModelSchema,
  RegionViewModelSchema,
  RepeatInputModelSchema,
  RepeatUpdateModelSchema,
  ResourceAllocationListViewModelSchema,
  ResourceAllocationViewModelSchema,
  ResourceAvailabilityViewModelSchema,
  ResourceBlockListViewModelSchema,
  ResourceBlockViewModelSchema,
  ResourceBulkUpdateModelSchema,
  ResourceGroupInputModelSchema,
  ResourceGroupListViewModelSchema,
  ResourceGroupViewModelSchema,
  ResourceInputModelSchema,
  ResourceListViewModelSchema,
  ResourceOptionsInputModelSchema,
  ResourceOptionsUpdateModelSchema,
  ResourceViewModelSchema,
  ScheduleInputModelSchema,
  ScheduleListViewModelSchema,
  ScheduleViewModelSchema,
  ServiceAllocationInputModelSchema,
  ServiceAllocationListViewModelSchema,
  ServiceAllocationViewModelSchema,
  ServiceAvailabilityViewModelSchema,
  ServiceBlockListViewModelSchema,
  ServiceBlockViewModelSchema,
  ServiceCalendarInputModelSchema,
  ServiceCalendarViewModelSchema,
  ServiceFeesUpdateModelSchema,
  ServiceGroupInputModelSchema,
  ServiceGroupListViewModelSchema,
  ServiceGroupViewModelSchema,
  ServiceInputModelSchema,
  ServiceListViewModelSchema,
  ServiceOptionsUpdateModelSchema,
  ServiceSettingsUpdateModelSchema,
  ServiceViewModelSchema,
  SystemTimezoneViewModelSchema,
  TimezoneViewModelSchema,
  WeekDayInputModelSchema,
} from '../components'

export const getSetupV1Appointments = os
  .route({
    method: 'GET',
    path: '/setup/v1/appointments',
    tags: ['Appointments'],
    summary: 'List Appointments',
    description:
      '<p>Use this endpoint to return a <b>List of Appointments</b>. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further. For more information: <a href="https://onsched.readme.io/docs/appointments-overview">Appointments Overview</a></p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      locationId: v.optional(v.string()),
      email: v.optional(v.string()),
      lastname: v.optional(v.string()),
      serviceId: v.optional(v.string()),
      calendarId: v.optional(v.string()),
      resourceId: v.optional(v.string()),
      customerId: v.optional(v.string()),
      serviceAllocationId: v.optional(v.string()),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      status: v.optional(v.string()),
      bookedBy: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(AppointmentListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1AppointmentsId = os
  .route({
    method: 'GET',
    path: '/setup/v1/appointments/{id}',
    tags: ['Appointments'],
    summary: 'Get Appointment',
    description:
      "<p>Use this endpoint to return an <b>Appointment</b> object. A valid <b>appointment id</b> is required. Find appointment id's by using the <i>GET​/setup​/v1​/appointments</i> endpoint.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(AppointmentViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1AppointmentsIdReassignResourceResourceId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/appointments/{id}/reassign/resource/{resourceId}',
    tags: ['Appointments'],
    summary: 'Reassign Appointment',
    description:
      "<p>Use this endpoint to <b>Reassign</b> an appointment from one resource to another. The result returned is a single appointment that was reassigned to the target resource. A valid <b>appointment id</b> and <b>resource id</b> is required. Find appointment id's by using the <i>GET /setup/v1/appointments</i> endpoint, find resource id's by using the <i>GET ​/setup​/v1​/resources</i> endpoint.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), resourceId: v.string() }))
  .output(AppointmentViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1Businessusers = os
  .route({
    method: 'GET',
    path: '/setup/v1/businessusers',
    tags: ['BusinessUsers'],
    summary: 'List Users',
    description:
      '<p>Use this endpoint to return a <b>List of Business Users and their Roles</b>. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      locationId: v.optional(v.string()),
      email: v.optional(v.string()),
      role: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(BusinessUserListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1Businessusers = os
  .route({
    method: 'POST',
    path: '/setup/v1/businessusers',
    tags: ['BusinessUsers'],
    summary: 'Create User',
    description:
      '<p>Use this endpoint to <b>Create</b> a Business User. If not specified, the business location defaults to the primary business location. </p>\r\n<p>Required fields: <b>Name</b>, <b>Email</b> and <b>Role</b><b>Note:</b> If the businessUser is a bookable resource (bizresource) then a resourceId is required.</p>\r\n<p>For role, use one of the values listed. <b>Business Roles Include: bizowner</b> (Business Owner), <b>bizadmin</b> (Business Administrator), <b>bizresource</b> (Business User - Bookable Resource).</p>\r\n<p>The <b>sendRegistrationInvite</b> parameter is available to API consumers for their own use. It provides no added functionality in OnSched.</p>',
    successDescription: 'Success',
  })
  .input(BusinessUserInputModelSchema)
  .output(BusinessUserViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1BusinessusersPermissions = os
  .route({
    method: 'GET',
    path: '/setup/v1/businessusers/permissions',
    tags: ['BusinessUsers'],
    summary: 'List User Permissions',
    description:
      '<p>Use this endpoint to return a <b>List of Business User Permissions by Role</b>. Results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      role: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(BusinessPermissionListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1BusinessusersEmailCompanies = os
  .route({
    method: 'GET',
    path: '/setup/v1/businessusers/{email}/companies',
    tags: ['BusinessUsers'],
    summary: 'List User Companies',
    description:
      '<p>Use this endpoint to return a <b>List of Companies</b> associated with the business users email requested. A business user <b>email</b> address is required. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      email: v.string(),
      searchText: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(AuthorizedCompanyListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1BusinessusersId = os
  .route({
    method: 'GET',
    path: '/setup/v1/businessusers/{id}',
    tags: ['BusinessUsers'],
    summary: 'Get User',
    description:
      "<p>Use this endpoint to return a <b>Business User</b> object. A valid <b>businessUser id</b> is required. Find businessUser id's using the <i>GET /setup/v1/businessusers</i> endpoint.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(BusinessUserViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1BusinessusersId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/businessusers/{id}',
    tags: ['BusinessUsers'],
    summary: 'Update User',
    description:
      '<p>Use this endpoint to <b>Update</b> a Business User. A valid <b>businessUser id</b> is required.</p>\r\n<p>\r\n  <b>Business Roles Include: bizowner</b> (Business Owner), <b>bizadmin</b> (Business Administrator), <b>bizresource</b> (Business User - Bookable Resource).</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      email: v.optional(v.nullable(v.string())),
      name: v.optional(v.nullable(v.string())),
      resourceId: v.optional(v.nullable(v.string())),
      role: v.optional(v.nullable(v.string())),
      sendRegistrationInvite: v.optional(v.boolean()),
    }),
  )
  .output(BusinessUserViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1BusinessusersId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/businessusers/{id}',
    tags: ['BusinessUsers'],
    summary: 'Delete User',
    description:
      '<p>Use this endpoint to permanently <b>Delete</b> a Business User. A valid <b>businessUser id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1Calendars = os
  .route({
    method: 'GET',
    path: '/setup/v1/calendars',
    tags: ['Calendars'],
    summary: 'List Calendars',
    description:
      '<p>Use this endpoint to return a <b>List of Calendars</b> from the requested location. If not specified, the business location defaults to the primary business location. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      locationId: v.optional(v.string()),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ScheduleListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1Calendars = os
  .route({
    method: 'POST',
    path: '/setup/v1/calendars',
    tags: ['Calendars'],
    summary: 'DEPRECATING: Create',
    description:
      '<p>\r\n  <b>DEPRECATING:</b> Create Calendar</p>\r\n<p>We are no longer supporting Multiple Calendar Functionality as it is part of our Legacy Application and has no relevance in the API.</p>',
    successDescription: 'Success',
  })
  .input(ScheduleInputModelSchema)
  .output(ScheduleViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1CalendarsBlockId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/calendars/block/{id}',
    tags: ['Calendars'],
    summary: 'Update Calendar Block',
    description:
      '<p>Use this endpoint to <b>Create</b> a Calendar Block. A valid <b>calendarBlock id</b> is required. Refer to the <i>POST ​/setup​/v1​/calendars​/{id}​/block</i> endpoint for fieldnames and details.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      endDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      endTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      reason: v.optional(v.nullable(v.string())),
      repeat: v.optional(RepeatInputModelSchema),
      repeats: v.optional(v.nullable(v.boolean())),
      startDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      startTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(CalendarBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1CalendarsBlockId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/calendars/block/{id}',
    tags: ['Calendars'],
    summary: 'Delete Calendar Block',
    description:
      '<p>Use this endpoint to permanently <b>Delete</b> a calendar block. A valid <b>calendarBlock id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(CalendarBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CalendarsBlocksId = os
  .route({
    method: 'GET',
    path: '/setup/v1/calendars/blocks/{id}',
    tags: ['Calendars'],
    summary: 'Get Calendar Block',
    description:
      '<p>Use this endpoint to return a <b>Calendar Block</b>. A valid <b>calendarBlock id</b> is required. </p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(CalendarBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CalendarsId = os
  .route({
    method: 'GET',
    path: '/setup/v1/calendars/{id}',
    tags: ['Calendars'],
    summary: 'Get Calendar',
    description:
      '<p>Use this endpoint to return a <b>Calendar</b> object. A valid <b>calendar id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ScheduleViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1CalendarsId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/calendars/{id}',
    tags: ['Calendars'],
    summary: 'Update Calendar',
    description:
      '<p>Use this endpoint to <b>Update</b> a calendar object. A valid <b>calendar id</b> is required. When your company was created a calendar object was automatically created with 24-hour weekly availability. Its <b>name = Main</b>, the <b>type = resource</b> and by default the <b>interval = 30 mins</b>. We are currently supporting resource calendar type. Other types were part of our Legacy Application and has no relevance in the API product.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      availability: v.optional(AvailabilityInputModelSchema),
      bookingsPerSlot: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      interval: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      locationId: v.optional(v.nullable(v.string())),
      name: v.optional(v.nullable(v.string())),
      resourceGroupId: v.optional(v.nullable(v.string())),
      type: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ScheduleViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1CalendarsId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/calendars/{id}',
    tags: ['Calendars'],
    summary: 'Delete Calendar',
    description:
      '<p>Use this endpoint to <b>Delete</b> a calendar object. A valid <b>calendar id</b> is required. The calendar is not permanently deleted and can be recovered by using the <i>PUT ​/setup​/v1​/calendars​/{id}​/recover </i>endpoint.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ScheduleViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1CalendarsIdBlock = os
  .route({
    method: 'POST',
    path: '/setup/v1/calendars/{id}/block',
    tags: ['Calendars'],
    summary: 'Create Calendar Block',
    description:
      '<p>Use this endpoint to <b>Create</b> a Calendar Block. A valid <b>calendar id</b> is required.</p>\r\n<p>Required fields: <b>startDate, endDate, startTime, endTime</b> and <b>reason</b>.</p>\r\n<p>Calendar blocks can be set to specific time ranges or for the whole day. Th block a whole day set the startTime to 0 and endTime to 2400.</p>\r\n<p>Calendar blocks can be for a specific date range instance or set to repeat at a specified frequency.</p>\r\n<p>\r\n  <b>Repeat object: (repeats = true)</b>\r\n</p>\r\n<p>The <b>frequency</b> can be set to a value of <b>D, W or M</b> for <b>Day, Week</b> or <b>Month</b> respectively.</p>\r\n<p>Use the <b>interval</b> property to specify the interval that the block repeats. For example, an interval of 2 for a weekly block means that the block will repeat every 2nd week beginning at the day specified. A daily block with an interval of 10 means the block will repeat every 10 days. The interval property applies to all repeat frequencies. <b>If using the repeat functionality an interval value is required</b>.</p>\r\n<p>\r\n  <b>DAILY BLOCKS</b>: Will repeat for each day of the week for the date range specified for the interval specified.  An interval value of “1” repeats every day, and an interval value of “3” is every 3rd day.</p>\r\n<p>\r\n  <b>WEEKLY BLOCKS</b>: Will repeat only on the specified days of the week for the date range specified. For weekly the <b>frequency</b>  is required and should be set to <b>“W”</b>.  You must specify the <b>weekdays</b> parameter. Weekdays are expressed as a string of digits with each single digit in the string representing a day of the week. The possible values are <b>0,1,2,3,4,5,6</b> where <b>0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday</b>. For example, a weekly frequency with an interval of “1”, and an entry of weekdays = “24”, will repeat each week on Tuesday and Thursday for the duration of the block date range.</p>\r\n<p>\r\n  <b>MONTHLY BLOCKS</b>: Will repeat either on the day of the month specified in the <b>monthDay</b> property or on the day of the week and week of the month specified by the <b>monthType</b> property.  In both cases <b>frequency</b> is required and should be set to <b>“M”</b>, monthly, <b>monthDay</b> is the day of the month you want blocked.  If monthDay=’15’ this means to block the 15th of every month in the date range requested. Using monthDay in conjunction with monthType addresses “day of the week and week of the month” scenario.  There are two possible values for monthType: <b>D for Day of Month</b> or <b>W for Week of Month.</b> For <b>monthType D</b>, monthDay value must be between 1 and 31. It is the day of the month to repeat on. For <b>monthType M</b>, monthDay value contains 2 digits: day of week (0-6), (0,1,2,3,4,5,6 where 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday) and week of month (1-5). 1 being the first week, 2 being the second. The third Thursday of the month is depicted as a monthType=”M” and monthDay=”43”.</p>\r\n<p>\r\n  <b>Repeats will end on the date specified by the end date.</b>\r\n</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      endDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      endTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      reason: v.optional(v.nullable(v.string())),
      repeat: v.optional(RepeatInputModelSchema),
      repeats: v.optional(v.nullable(v.boolean())),
      startDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      startTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(ResourceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CalendarsIdBlocks = os
  .route({
    method: 'GET',
    path: '/setup/v1/calendars/{id}/blocks',
    tags: ['Calendars'],
    summary: 'List Calendar Blocks',
    description:
      '<p>Use this endpoint to return a <b>List of Calendar Blocks</b> for the requested calendar. A valid <b>calendar id</b> is required. </p>',
    successDescription: 'Valid response',
  })
  .input(
    v.object({
      id: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(CalendarBlockListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1CalendarsIdRecover = os
  .route({
    method: 'PUT',
    path: '/setup/v1/calendars/{id}/recover',
    tags: ['Calendars'],
    summary: 'Recover Calendar',
    description:
      '<p>Use this endpoint to <b>Recover</b> a previously deleted calendar object. A valid <b>calendar id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ScheduleViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CalendarsIdServices = os
  .route({
    method: 'GET',
    path: '/setup/v1/calendars/{id}/services',
    tags: ['Calendars'],
    summary: 'List Calendar Services',
    description:
      "<p>Use this endpoint to return a <b>List of Linked Services</b> of a calendar object. A valid <b>calendar id</b> is required. Find calendar id's by using the <i>GET /setup/v1/calendars</i> endpoint.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ServiceListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1Companies = os
  .route({
    method: 'GET',
    path: '/setup/v1/companies',
    tags: ['Companies'],
    summary: 'Get Company',
    description:
      '<p>Use this endpoint to return the <b>Authorized Company</b> information. The company is the main entity that oversees all business locations defined below it, hierarchically. </p>\r\n<p>Access to the company credentials gives you access to all business locations defined in the authorized company. Client credentials resolve to a single company and are purposely hidden from this endpoint.</p>',
    successDescription: 'Success',
  })
  .output(CompanyViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1Companies = os
  .route({
    method: 'POST',
    path: '/setup/v1/companies',
    tags: ['Companies'],
    summary: 'Create Company',
    description:
      '<p>Use this endpoint to <b>Create</b> a new authorized company.</p>\r\n<p>\r\n  <b>Note: Special API Partner credentials are required to access this endpoint.</b>\r\n</p>\r\n<p>The <b>name, registrationEmail, phone, country</b> and <b>timezoneName</b> are required fields. For <b>country</b> use the standard ISO 3166 2-character country code.</p>\r\n<p>The <b>timezoneName</b> must be expressed as an IANA Timezone e.g., <i>America/New_York</i>.</p>\r\n<p>For more information: <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">Timezone IANA Wiki</a></p>',
    successDescription: 'Success',
  })
  .input(CompanyInputModelSchema)
  .output(CompanyViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1Companies = os
  .route({
    method: 'PUT',
    path: '/setup/v1/companies',
    tags: ['Companies'],
    summary: 'Update Company',
    description:
      '<p>Use this endpoint to <b>Update</b> the authorized company information. Your client credentials resolve to a single company. The timezoneName must be expressed as an IANA Timezone, e.g., <i>America/New_York</i>. </p>\r\n<p>For more information: <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">Timezone IANA Wiki</a></p>',
    successDescription: 'Success',
  })
  .input(CompanyUpdateModelSchema)
  .output(CompanyViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CompaniesDomains = os
  .route({
    method: 'GET',
    path: '/setup/v1/companies/domains',
    tags: ['Companies'],
    summary: 'List Company Domains',
    description:
      '<p>Use this endpoint to return a <b>List of Company Domains</b> for the authorized company. To share the OnSchedJS booking widget on your website or in your application your domain must be listed.</p>',
    successDescription: 'Success',
  })
  .output(CompanyDomainListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1CompaniesDomains = os
  .route({
    method: 'POST',
    path: '/setup/v1/companies/domains',
    tags: ['Companies'],
    summary: 'Create Company Domain',
    description:
      '<p>Use this endpoint to <b>Create</b> an OnSchedJs domain for your authorized company. To share the OnSchedJS booking widget on your website or in your application you must add the domain.</p>',
    successDescription: 'Success',
  })
  .input(CompanyDomainInputModelSchema)
  .output(CompanyDomainViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CompaniesDomainsId = os
  .route({
    method: 'GET',
    path: '/setup/v1/companies/domains/{id}',
    tags: ['Companies'],
    summary: 'Get Company Domain',
    description:
      '<p>Use this endpoint to return a <b>Company Domain</b> object. A valid <b>companyDomain id</b> is required. </p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(CompanyDomainViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1CompaniesDomainsId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/companies/domains/{id}',
    tags: ['Companies'],
    summary: 'Update Company Domain',
    description:
      '<p>Use this endpoint to <b>Update</b> an OnSchedJs domain for your authorized company. A valid <b>companyDomain id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), domain: v.optional(v.nullable(v.string())) }))
  .output(CompanyDomainViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1CompaniesDomainsId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/companies/domains/{id}',
    tags: ['Companies'],
    summary: 'Delete Company Domain',
    description:
      '<p>Use this endpoint to <b>Delete</b> an OnSchedJs domain from your authorized company. A valid <b>companyDomain id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(CompanyDomainViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CompaniesEmailTemplates = os
  .route({
    method: 'GET',
    path: '/setup/v1/companies/email/templates',
    tags: ['Companies'],
    summary: 'List Email Templates',
    description:
      '<p>Use this endpoint to return a <b>List of Email Templates</b> that are provided and may be customized. If the template has been customized, the customized property is true. The scope parameter indicates if the email template has been customized at the Business Location level or Company level. This endpoint returns <b>only company level templates</b>, so the scope is always company.</p>',
    successDescription: 'Success',
  })
  .output(EmailTemplateListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CompaniesEmailTemplatesMaster = os
  .route({
    method: 'GET',
    path: '/setup/v1/companies/email/templates/master',
    tags: ['Companies'],
    summary: 'Get Master Template Settings',
    description:
      '<p>Use this endpoint to return the <b>Master Email Template Settings</b>. Settings exist for showing or hiding email panels and for changing color schemes. </p>',
    successDescription: 'Success',
  })
  .output(MasterEmailTemplateSettingsViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1CompaniesEmailTemplatesMaster = os
  .route({
    method: 'POST',
    path: '/setup/v1/companies/email/templates/master',
    tags: ['Companies'],
    summary: 'Create Master Template Settings',
    description:
      '<p>Use this endpoint to <b>Create Custom Master Email Template Settings</b>. Settings exist for showing or hiding email panels and for changing color schemes. Use the <i>GET ​/setup​/v1​/companies​/email​/templates</i> endpoint to display the settings offered. Changes to the Master Template Settings will be reflected in all business locations associated with this company. </p>\r\n<p>The email template endpoints work a little differently than most. There are no endpoints to update the templates, we use the post endpoint to create a custom template instead. This endpoint creates a new custom Master Template Settings file that will be used instead. If you delete it you are deleting the custom template settings you created and the original default Master Template created by OnSched would be reactivated.</p>',
    successDescription: 'Success',
  })
  .input(MasterTemplateSettingsInputModelSchema)
  .output(MasterEmailTemplateSettingsViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1CompaniesEmailTemplatesMaster = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/companies/email/templates/master',
    tags: ['Companies'],
    summary: 'Delete Master Template Settings',
    description:
      '<p>Use this endpoint to <b>Delete Custom Master Email Template Settings</b>. Deleting a custom master email template setting will reactivate the original default OnSched template settings.</p>',
    successDescription: 'Success',
  })
  .output(MasterEmailTemplateSettingsViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CompaniesEmailTemplatesTemplateName = os
  .route({
    method: 'GET',
    path: '/setup/v1/companies/email/templates/{templateName}',
    tags: ['Companies'],
    summary: 'Get Email Template',
    description:
      "<p>Use this endpoint to return the requested <b>Email Template</b>. If it wasn't customized the default template is returned. The response content is in html format. A valid emailTemplate <b>name</b> is required. Find template names by using the: <i>GET ​/setup​/v1​/companies​/email​/templates</i> endpoint. Note: The master template cannot be accessed here. </p>\r\n<p>To create custom company email templates, go to the <i>POST ​/setup​/v1​/locations​/{id}​/email​/templates</i> endpoint and create a template using the Primary Business Location Id.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ templateName: v.string() }))
  .output(ContentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CompaniesRegions = os
  .route({
    method: 'GET',
    path: '/setup/v1/companies/regions',
    tags: ['Companies'],
    summary: 'List Regions',
    description:
      '<p>Use this endpoint to return a list of <b>Regions</b> in the authorized company. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further. </p>',
    successDescription: "region object's",
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(RegionListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1CompaniesRegions = os
  .route({
    method: 'POST',
    path: '/setup/v1/companies/regions',
    tags: ['Companies'],
    summary: 'Create Region',
    description:
      '<p>Use this endpoint to <b>Create</b> a region object. Regions can be mapped to business locations. They can be used by the locations endpoints to filter locations by region id.</p>',
    successDescription: 'Success',
  })
  .input(RegionInputModelSchema)
  .output(RegionViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CompaniesRegionsId = os
  .route({
    method: 'GET',
    path: '/setup/v1/companies/regions/{id}',
    tags: ['Companies'],
    summary: 'Get Region',
    description:
      '<p>Use this endpoint to return a <b>Region</b> object. A valid <b>region id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(RegionViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1CompaniesRegionsId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/companies/regions/{id}',
    tags: ['Companies'],
    summary: 'Update Region',
    description:
      '<p>Use this endpoint to <b>Update</b> a region object. A valid <b>region id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), name: v.optional(v.nullable(v.string())) }))
  .output(RegionViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1CompaniesRegionsId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/companies/regions/{id}',
    tags: ['Companies'],
    summary: 'Delete Region',
    description:
      "<p>Use this endpoint to <b>Delete</b> a region object. A valid <b>region id</b> is required. If the region is related to any business locations it won't be deleted. You must first remove any references to region id from the business locations prior to deleting.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(RegionViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CompaniesTimezonesDate = os
  .route({
    method: 'GET',
    path: '/setup/v1/companies/timezones/{date}',
    tags: ['Companies'],
    summary: 'List Time Zones',
    description:
      '<p>Use this endpoint to return a <b>List of timezone names, timezoneIana and tzOffset values</b> calculated for the date requested. Daylight Savings may or may not apply depending on the date specified.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  )
  .output(TimezoneViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1Customers = os
  .route({
    method: 'GET',
    path: '/setup/v1/customers',
    tags: ['Customers'],
    summary: 'List Customers',
    description:
      '<p>Use this endpoint to return a <b>List of Customers</b>. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      locationId: v.optional(v.string()),
      groupId: v.optional(v.string()),
      email: v.optional(v.string()),
      lastname: v.optional(v.string()),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(CustomerListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CustomersId = os
  .route({
    method: 'GET',
    path: '/setup/v1/customers/{id}',
    tags: ['Customers'],
    summary: 'Get Customer',
    description:
      "<p>Use this endpoint to return a <b>Customer</b> object. A valid <b>customer id</b> is required. Find customer id's by using the <i>GET /setup/v1/customers</i> endpoint.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(CustomerViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1CustomersIdPrivacy = os
  .route({
    method: 'GET',
    path: '/setup/v1/customers/{id}/privacy',
    tags: ['Customers'],
    summary: 'Get Customer Data',
    description:
      "<p>Use this endpoint to return the <b>Customer</b> object. A valid <b>customer id</b> is required. Find customer id's using the <i>GET /setup/v1/customers</i> endpoint.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(CustomerPrivacyViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1Locations = os
  .route({
    method: 'GET',
    path: '/setup/v1/locations',
    tags: ['Locations'],
    summary: 'List Locations',
    description:
      '<p>Use this endpoint to <b>List Business Locations</b> associated with your company. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>\r\n<p>\r\n  <b>IMPORTANT DEPRECATION NOTICE</b>: The following online settings parameters were intended for internal use in our Portal application only. They will be deprecated on <b>OCTOBER 15, 2022</b>. These fields are currently part of the <b>SETTINGS</b> object in all location endpoints: <b>businessId, enabled, familyMembersEnabled, serviceLabel, resourceLabel, resourceAnyLabel, resourceSelection, liveMode, formFlow, availabilityForm, showServiceGroups, showOnSchedLogo, showBusinessLogo, disableAuthorization, hideNavBar, hideLocationNav, hideServiceGroupsNav, hideServicesNav, hideContinueBooking, returnToService, returnToAvailability, hideBreadCrumbNav.</b> If you are using these fields, please adjust your code to handle the deprecation or let us know by submitting a ticket to: <b><i>support@onsched.com</i></b> as we do not want to interrupt your existing workflows.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      serviceId: v.optional(v.string()),
      friendlyId: v.optional(v.string()),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(LocationListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1Locations = os
  .route({
    method: 'POST',
    path: '/setup/v1/locations',
    tags: ['Locations'],
    summary: 'Create Location',
    description:
      '<p>Use this endpoint to <b>Create</b> a new business location. The result is a business location object with a GUID assigned to the location.</p>\r\n<p>The <b>name</b> and <b>timezoneName</b> fields are required. The <b>timezoneName</b> must be expressed as an IANA Timezone e.g., <i>America/New_York</i>. Refer to: <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">Timezone Wiki</a> for a listing of IANA time zones.</p>\r\n<p>\r\n  <b>Business hours</b> are set by defining the <b>startTime</b> and <b>endTime</b> values for each day available/open. All days of the week must be provided when setting availability. Days are defined as <b>sun, mon, tue, wed, thu, fri and sat</b>. Start and End Times are entered in <b>military format. e.g., 800 is 8:00am, 2230 is 10:30pm</b>. If there is no physical location and the business hours are irrelevant, set the hours to open 24 hours by setting startTime=0 and endTime=2400. To set a whole day as unavailable, set both the startTime and endTime to 0. </p>\r\n<p>\r\n  <b>Settings</b> can be set here. Booking timer minutes, book ahead restrictions and customer bookings per day are all available here. Please read about the settings scope parameter before setting these values as it may simplify your process.</p>\r\n<p>\r\n  <b>Settings Scope</b> can be set to the company or the business location level. You can have all locations use the same company level settings or individual business locations can define their own, business location scope. If you want to use the company settings throughout all locations, do not pass in <b>settings element</b>. To create business location scoped settings, pass in the <b>settings element</b> with the field values defined in the post body. </p>\r\n<p>\r\n  <b>Appointment Reminders</b> Reminder values are used to define how many hours, days, or weeks (interval value) prior to the appointment to send the reminder. <b>Interval</b> values are used to define the reminder interval: <b>1 = Hours</b>, <b>2 = Days</b> and <b>3 = Weeks</b>. The reminder fields are numbers. If you are using the hours interval, use a number from 1 to 24.</p>\r\n<p>Example 1: <b>emailFirstReminder:  1, emailFirstReminderInterval:  2</b> - results in 1st reminder being sent <b>1 Day before</b> the appointment time.</p>\r\n<p>Example 2: <b>emailSecondReminder: 3, emailSecondReminderInterval: 1</b> - results in 2nd reminder being sent <b>3 Hours before</b> the appointment time.</p>\r\n<p>\r\n  <b>IMPORTANT DEPRECATION NOTICE</b>: The following online settings parameters were intended for internal use in our Portal application only. They will be deprecated on <b>OCTOBER 15, 2022</b>. These fields are currently part of the <b>SETTINGS</b> object in all location endpoints: <b>businessId, enabled, familyMembersEnabled, serviceLabel, resourceLabel, resourceAnyLabel, resourceSelection, liveMode, formFlow, availabilityForm, showServiceGroups, showOnSchedLogo, showBusinessLogo, disableAuthorization, hideNavBar, hideLocationNav, hideServiceGroupsNav, hideServicesNav, hideContinueBooking, returnToService, returnToAvailability, hideBreadCrumbNav.</b> If you are using these fields, please adjust your code to handle the deprecation or let us know by submitting a ticket to: <b><i>support@onsched.com</i></b> as we do not want to interrupt your existing workflows.</p>',
    successDescription: 'Success',
  })
  .input(LocationInputModelSchema)
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1LocationsBulk = os
  .route({
    method: 'POST',
    path: '/setup/v1/locations/bulk',
    tags: ['Locations'],
    summary: 'Create Locations Bulk',
    description:
      '<p>Use this endpoint to <b>Create Bulk</b> business locations. The posted list of locations cannot exceed 100 location objects per transaction for performance purposes. The result is a list of new business location objects with a GUID assigned to each location.</p>\r\n<p>The <b>name</b> and <b>timezoneName</b> fields are required. The <b>timezoneName</b> must be expressed as an IANA Timezone e.g., <i>America/New_York</i>. Refer to: <a href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones">Timezone Wiki</a> for a listing of IANA time zones.</p>\r\n<p>\r\n  <b>Business hours</b> are set by defining the <b>startTime</b> and <b>endTime</b> values for each day available/open. All days of the week must be provided when setting availability. Days are defined as <b>sun, mon, tue, wed, thu, fri and sat</b>. Start and End Times are entered in <b>military format. e.g., 800 is 8:00am, 2230 is 10:30pm</b>. If there is no physical location and the business hours are irrelevant, set the hours to open 24 hours by setting startTime=0 and endTime=2400. To set a whole day as unavailable, set both the startTime and endTime to 0. </p>\r\n<p>\r\n  <b>Settings</b> can be set here. Booking timer minutes, book ahead restrictions and customer bookings per day are all available here. Please read about the settings scope parameter before setting these values as it may simplify your process.</p>\r\n<p>\r\n  <b>Settings Scope</b> can be set to the company or the business location level. You can have all locations use the same company level settings or individual business locations can define their own, business location scope. If you want to use the company settings throughout all locations, do not pass in <b>settings element</b>. To create business location scoped settings, pass in the <b>settings element</b> with the field values defined in the post body. </p>\r\n<p>\r\n  <b>Appointment Reminders</b> Reminder values are used to define how many hours, days, or weeks (interval value) prior to the appointment to send the reminder. <b>Interval</b> values are used to define the reminder interval: <b>1 = Hours</b>, <b>2 = Days</b> and <b>3 = Weeks</b>. The reminder fields are numbers. If you are using the hours interval, use a number from 1 to 24.</p>\r\n<p>Example 1: <b>emailFirstReminder:  1, emailFirstReminderInterval:  2</b> - results in 1st reminder being sent <b>1 Day before</b> the appointment time.</p>\r\n<p>Example 2: <b>emailSecondReminder: 3, emailSecondReminderInterval: 1</b> - results in 2nd reminder being sent <b>3 Hours before</b> the appointment time.</p>\r\n<p>\r\n  <b>IMPORTANT DEPRECATION NOTICE</b>: The following online settings parameters were intended for internal use in our Portal application only. They will be deprecated on <b>OCTOBER 15, 2022</b>. These fields are currently part of the <b>SETTINGS</b> object in all location endpoints: <b>businessId, enabled, familyMembersEnabled, serviceLabel, resourceLabel, resourceAnyLabel, resourceSelection, liveMode, formFlow, availabilityForm, showServiceGroups, showOnSchedLogo, showBusinessLogo, disableAuthorization, hideNavBar, hideLocationNav, hideServiceGroupsNav, hideServicesNav, hideContinueBooking, returnToService, returnToAvailability, hideBreadCrumbNav.</b> If you are using these fields, please adjust your code to handle the deprecation or let us know by submitting a ticket to: <b><i>support@onsched.com</i></b> as we do not want to interrupt your existing workflows.</p>',
    successDescription: 'Success',
  })
  .input(LocationsInputModelSchema)
  .output(v.array(LocationViewModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1LocationsServicesId = os
  .route({
    method: 'GET',
    path: '/setup/v1/locations/services/{id}',
    tags: ['Locations'],
    summary: 'Get Linked Service',
    description:
      '<p>Use this endpoint to <b>Get a Linked Service</b>. A valid <b>locationService id</b> is required.</p>',
    successDescription: 'location service objects',
  })
  .input(v.object({ id: v.string() }))
  .output(BusinessServiceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1LocationsServicesId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/locations/services/{id}',
    tags: ['Locations'],
    summary: 'Unlink Service',
    description:
      '<p>Use this endpoint to <b>Unlink</b> a location service from a business location. A valid <b>locationService id</b> is required. Find location services by using the <i>GET ​/setup​/v1​/locations​/{id}​/services</i> endpoint. </p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1LocationsId = os
  .route({
    method: 'GET',
    path: '/setup/v1/locations/{id}',
    tags: ['Locations'],
    summary: 'Get Location',
    description:
      "<p>Use this endpoint to return a <b>Location</b> object. A valid <b>location id</b> is required. If not specified, the business location defaults to the primary business location. Find all business location id's, by using the <i>GET /consumer/v1/locations</i> endpoint.</p>\r\n<p>\r\n  <b>IMPORTANT DEPRECATION NOTICE</b>: The following online settings parameters were intended for internal use in our Portal application only. They will be deprecated on <b>OCTOBER 15, 2022</b>. These fields are currently part of the <b>SETTINGS</b> object in all location endpoints: <b>businessId, enabled, familyMembersEnabled, serviceLabel, resourceLabel, resourceAnyLabel, resourceSelection, liveMode, formFlow, availabilityForm, showServiceGroups, showOnSchedLogo, showBusinessLogo, disableAuthorization, hideNavBar, hideLocationNav, hideServiceGroupsNav, hideServicesNav, hideContinueBooking, returnToService, returnToAvailability, hideBreadCrumbNav.</b> If you are using these fields, please adjust your code to handle the deprecation or let us know by submitting a ticket to: <b><i>support@onsched.com</i></b> as we do not want to interrupt your existing workflows.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1LocationsId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/locations/{id}',
    tags: ['Locations'],
    summary: 'Update Location',
    description:
      '<p>Use this endpoint to <b>Update</b> a business location object. A valid business <b>location id</b> is required. The optional removeRegion query parameter can be used to remove the region relationship from the location.</p>\r\n<p>If the settings element is populated the scope will be set to the business location with the settings supplied. If your settings are uniform across all locations, then do not supply the settings element and the location will use the settings defined on the primary business location (company scoped). Company scoped settings cascade down to the locations. You can override any location that needs different settings by providing settings in the update model. Use the <i>PUT /setup/v1/locations/{id}/settings/scope/{settingsScope}</i> endpoint to change the settings scope only. This is typically used when switching from business location scope back to company.</p>\r\n<p>Refer to: <i><b>POST ​/setup​/v1​/locations</b></i> endpoint for details.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      removeRegion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      address: v.optional(AddressUpdateModelSchema),
      adminEmail: v.optional(v.nullable(v.string())),
      adminName: v.optional(v.nullable(v.string())),
      appointmentReminders: v.optional(AppointmentRemindersInputModelSchema),
      businessHours: v.optional(BusinessHoursUpdateModelSchema),
      defaults: v.optional(BusinessDefaultsUpdateModelSchema),
      email: v.optional(v.nullable(v.string())),
      fax: v.optional(v.nullable(v.string())),
      friendlyId: v.optional(v.nullable(v.string())),
      name: v.optional(v.nullable(v.string())),
      phone: v.optional(v.nullable(v.string())),
      regionId: v.optional(v.nullable(v.string())),
      settings: v.optional(OnlineSettingsUpdateModelSchema),
      timezoneName: v.optional(v.nullable(v.string())),
      website: v.optional(v.nullable(v.string())),
    }),
  )
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1LocationsId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/locations/{id}',
    tags: ['Locations'],
    summary: 'Delete Location',
    description:
      '<p>Use this endpoint to <b>Delete</b> a business location. A valid business <b>location id</b> is required. The location is not permanently deleted and can be recovered by using the <i>PUT /setup​/v1​/locations​/{id}​/recover</i> endpoint.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1LocationsIdAppointmentreminders = os
  .route({
    method: 'GET',
    path: '/setup/v1/locations/{id}/appointmentreminders',
    tags: ['Locations'],
    summary: 'Get Reminders',
    description:
      '<p>Use this endpoint to <b>Get Email and SMS appointment reminder settings</b> for the requested location. A valid business <b>location id</b> is required. </p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(AppointmentReminderViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1LocationsIdAppointmentreminders = os
  .route({
    method: 'PUT',
    path: '/setup/v1/locations/{id}/appointmentreminders',
    tags: ['Locations'],
    summary: 'Update Reminders',
    description:
      '<p>Use this endpoint to <b>Update</b> Email and SMS appointment reminder settings for the requested location. A valid business <b>location id</b> is required. </p>\r\n<p>\r\n  <b>Appointment Reminders</b> Reminder values are used to define how many hours, days, or weeks (interval value) prior to the appointment to send the reminder. <b>Interval</b> values are used to define the reminder interval: <b>1 = Hours</b>, <b>2 = Days</b> and <b>3 = Weeks</b>. The reminder fields are numbers. If you are using the hours interval, use a number from 1 to 24.</p>\r\n<p>Example 1: <b>emailFirstReminder:  1, emailFirstReminderInterval:  2</b> - results in 1st reminder being sent <b>1 Day before</b> the appointment time.</p>\r\n<p>Example 2: <b>emailSecondReminder: 3, emailSecondReminderInterval: 1</b> - results in 2nd reminder being sent <b>3 Hours before</b> the appointment time.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      emailFirstReminder: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      emailFirstReminderInterval: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      emailSecondReminder: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      emailSecondReminderInterval: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      smsFirstReminder: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      smsFirstReminderInterval: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      smsSecondReminder: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      smsSecondReminderInterval: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1LocationsIdDeleteallimages = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/locations/{id}/deleteallimages',
    tags: ['Locations'],
    summary: 'Delete All Location Images',
    description:
      '<p>Use this endpoint to <b>Delete All</b> location images from the location blob storage container. An option exists to use upper case for matching the subdirectory name. Legacy apps stored pics using upper case while the API uses lower case names.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      uppercase: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1LocationsIdDeleteimage = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/locations/{id}/deleteimage',
    tags: ['Locations'],
    summary: 'Delete Location Image',
    description:
      '<p>Use this endpoint to <b>Delete</b> a previously uploaded location image. A valid business <b>location id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1LocationsIdEmailTemplates = os
  .route({
    method: 'GET',
    path: '/setup/v1/locations/{id}/email/templates',
    tags: ['Locations'],
    summary: 'List Email Templates',
    description:
      '<p>Use this endpoint to return a <b>List of Email Templates</b> that are provided and may be customized. If the template has been customized, the customized property is true. The scope parameter indicates if the email template has been customized. This endpoint returns <b>only company level templates</b>, so the scope is always company.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(EmailTemplateListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1LocationsIdEmailTemplates = os
  .route({
    method: 'POST',
    path: '/setup/v1/locations/{id}/email/templates',
    tags: ['Locations'],
    summary: 'Create Custom Template',
    description:
      '<p>Use this endpoint to a <b>Create</b> a Custom Email Template. You must convert the content to a base64 encoded string. Updates to the primary business location create company scoped custom templates. Updates to non-primary business locations create business location scoped custom templates. The master template cannot be updated with this endpoint.</p>\r\n<p>The email template endpoints work a little differently than most. There are no endpoints to update the templates, we use the post endpoint to create a custom template instead. This endpoint creates a new email template that will be used instead. If you delete it, you are deleting the custom template you created and the original default template created by OnSched will be reactivated.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      templateContent: v.optional(v.nullable(v.string())),
      templateName: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ContentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1LocationsIdEmailTemplatesMaster = os
  .route({
    method: 'GET',
    path: '/setup/v1/locations/{id}/email/templates/master',
    tags: ['Locations'],
    summary: 'Get Master Template Settings',
    description:
      '<p>Use this endpoint to get <b>Master Email Template Settings</b>. A valid business <b>location id</b> is required. Settings exist for showing or hiding panels and for changing color schemes. </p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(MasterEmailTemplateSettingsViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1LocationsIdEmailTemplatesMaster = os
  .route({
    method: 'POST',
    path: '/setup/v1/locations/{id}/email/templates/master',
    tags: ['Locations'],
    summary: 'Create Master Template Settings',
    description:
      '<p>Use this endpoint to <b>Create Custom Master Email Template Settings</b>. A valid business <b>location id</b> is required. Settings exist for showing or hiding email panels and for changing color schemes. Use the <i>GET ​/setup​/v1​/locations​/{id}​/email​/templates​/masterSettings</i> endpoint to display the settings offered. Changes to the Master Template Settings will be reflected in all business locations associated with this company. </p>\r\n<p>The email template endpoints work a little differently than most. There are no endpoints to update the templates, we use the post endpoint to create a custom template instead. This endpoint creates a new custom Master Template Settings file that will be used instead. If you delete it, you are deleting the custom template settings you created and the original default Master Template created by OnSched would be reactivated.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      centerEmailContent: v.optional(v.nullable(v.boolean())),
      centerEmailContentPanel: v.optional(v.nullable(v.boolean())),
      centerEmailFooter: v.optional(v.nullable(v.boolean())),
      contentBackgroundColor: v.optional(v.nullable(v.string())),
      contentColor: v.optional(v.nullable(v.string())),
      contentLinkColor: v.optional(v.nullable(v.string())),
      emailBackgroundColor: v.optional(v.nullable(v.string())),
      emailColor: v.optional(v.nullable(v.string())),
      emailLinkColor: v.optional(v.nullable(v.string())),
      footerFontSize: v.optional(v.nullable(v.string())),
      footerLogoHeight: v.optional(v.nullable(v.string())),
      footerLogoPadding: v.optional(v.nullable(v.string())),
      footerPanelEmailContact: v.optional(v.nullable(v.boolean())),
      footerPanelPhoneContact: v.optional(v.nullable(v.boolean())),
      footerPanelWebsiteContact: v.optional(v.nullable(v.boolean())),
      headerLogoHeight: v.optional(v.nullable(v.string())),
      headerLogoPadding: v.optional(v.nullable(v.string())),
      panelBackgroundColor: v.optional(v.nullable(v.string())),
      panelColor: v.optional(v.nullable(v.string())),
      panelLinkColor: v.optional(v.nullable(v.string())),
      privacyPolicyLink: v.optional(v.nullable(v.string())),
      showContentPanel: v.optional(v.nullable(v.boolean())),
      showFooterLogo: v.optional(v.nullable(v.boolean())),
      showFooterPanel: v.optional(v.nullable(v.boolean())),
      showHeaderLogo: v.optional(v.nullable(v.boolean())),
      showHeaderPanel: v.optional(v.nullable(v.boolean())),
    }),
  )
  .output(MasterEmailTemplateSettingsViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1LocationsIdEmailTemplatesMaster = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/locations/{id}/email/templates/master',
    tags: ['Locations'],
    summary: 'Delete Master Template Settings',
    description:
      '<p>Use this endpoint to <b>Delete Custom Master Email Template Settings</b>. A valid business <b>location id</b> is required. Deleting a custom master email template will reactivate the original default OnSched template settings.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(MasterEmailTemplateSettingsViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1LocationsIdEmailTemplatesTemplateName = os
  .route({
    method: 'GET',
    path: '/setup/v1/locations/{id}/email/templates/{templateName}',
    tags: ['Locations'],
    summary: 'Get Email Template',
    description:
      "<p>Use this endpoint to return the requested <b>Email Template</b>. The template is from the primary business location. If it wasn't customized the default template is returned. The response content is in html format. A valid <b>emailTemplate name</b> is required. Find template names by using the <i>GET ​/setup​/v1​/locations​/{id}​/email​/templates</i> endpoint. Note: The master template cannot be accessed here. </p>",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), templateName: v.string() }))
  .output(ContentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1LocationsIdEmailTemplatesTemplateName = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/locations/{id}/email/templates/{templateName}',
    tags: ['Locations'],
    summary: 'Delete Custom Template',
    description:
      '<p>Use this endpoint to <b>Delete</b> a Custom Email Template that was previously created. A valid business <b>location id</b> and email <b>templateName</b> are required. Deleting a custom email template will revert the template back to its default originally created by OnSched. Changes will be reflected in all business locations associated with this company.</p>\r\n<p>The email template endpoints work a little differently than most. When you delete you are deleting the custom template you created, and the original default Email Template created by OnSched will be reactivated.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), templateName: v.string() }))
  .output(ContentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1LocationsIdGoogleServiceAccount = os
  .route({
    method: 'POST',
    path: '/setup/v1/locations/{id}/google/service/account',
    tags: ['Locations'],
    summary: 'Create Google Cal Access',
    description:
      '<p>Use this endpoint to <b>Authorize Access</b> to google calendar users in your organization. You must create/have a Google Service account as an admin of your GSuite, then save the credentials as a Json Key file. This <b>Json Key</b> and a valid business <b>location id</b> are required. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      auth_provider_x509_cert_url: v.optional(v.nullable(v.string())),
      auth_uri: v.optional(v.nullable(v.string())),
      client_email: v.optional(v.nullable(v.string())),
      client_id: v.optional(v.nullable(v.string())),
      client_x509_cert_url: v.optional(v.nullable(v.string())),
      private_key: v.optional(v.nullable(v.string())),
      private_key_id: v.optional(v.nullable(v.string())),
      project_id: v.optional(v.nullable(v.string())),
      token_uri: v.optional(v.nullable(v.string())),
      type: v.optional(v.nullable(v.string())),
    }),
  )
  .output(GoogleServiceAccountCredsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1LocationsIdGoogleServiceAccount = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/locations/{id}/google/service/account',
    tags: ['Locations'],
    summary: 'Delete Google Cal Access',
    description:
      '<p>Use this endpoint to <b>Delete</b> authorized access to all google calendar users in your organization. Upon deletion Google Calendars will no longer be synced for resources.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1LocationsIdHolidaysHolidayIdClosed = os
  .route({
    method: 'PUT',
    path: '/setup/v1/locations/{id}/holidays/{holidayId}/{closed}',
    tags: ['Locations'],
    summary: 'Update Location Holidays',
    description:
      '<p>Use this endpoint to <b>Update</b> Business Holidays as Opened or Closed. A valid business <b>location id</b> is required. If not specified, the business location defaults to the primary business location.</p>\r\n<p>Holidays are automatically defined with the initial Post Location endpoint and are based on country code. Find your location holiday codes by using the: <i>GET /setup​/v1​/locations​/{id}</i> endpoint. Change your holidays to open or closed by passing in the <b>holidayId</b> along with the <b>closed</b> boolean value to change the status of a specific holiday. Pass in an <b>asterisk *</b> for the holidayId then all business holidays will be set as defined.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      holidayId: v.string(),
      closed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1LocationsIdRecover = os
  .route({
    method: 'PUT',
    path: '/setup/v1/locations/{id}/recover',
    tags: ['Locations'],
    summary: 'Recover Location',
    description:
      '<p>Use this endpoint to <b>Recover</b> a deleted business location. A valid business <b>location id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1LocationsIdServices = os
  .route({
    method: 'GET',
    path: '/setup/v1/locations/{id}/services',
    tags: ['Locations'],
    summary: 'List Location Linked Services',
    description:
      '<p>Use this endpoint to return a list of <b>Location Linked Services</b>. A valid business <b>location id</b> is required. By default, there are no location linked services attached to a location. Refer to the: <i>POST /setup​/v1​/locations​/{id}​/services</i> for details. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: 'location service objects',
  })
  .input(
    v.object({
      id: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(BusinessServiceListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1LocationsIdServices = os
  .route({
    method: 'POST',
    path: '/setup/v1/locations/{id}/services',
    tags: ['Locations'],
    summary: 'Create Linked Service',
    description:
      '<p>Use this endpoint to <b>Link Services</b> to a location object. A valid business <b>location id</b> is required. By default, there are <i>no services linked</i> to a location. </p>\r\n<p>Services are definable globally at the Company level and associated with the Primary Business Location, or at a Secondary Business Location. When accessing the Services endpoints, by default, API consumers are provided with a <b>combined</b> list of Services defined from both the Primary and Secondary Business Location.</p>\r\n<p>If necessary, the list of Service(s) provided can be cherry-picked/linked to <b>only include specific Service(s)</b> by using this endpoint. This allows for a subset of defined Services to be provided for a location.</p>\r\n<p>Supplying the list of services ids to cherry-pick/link to the location in the request body will explicitly define which Primary Location Services are offered by the specified business location.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1LocationsIdServices = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/locations/{id}/services',
    tags: ['Locations'],
    summary: 'Delete Linked Services',
    description:
      '<p>Use this endpoint to <b>Delete All</b> location linked services from a business location. A valid business <b>location id</b> is required. </p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1LocationsIdSettingsScopeSettingsScope = os
  .route({
    method: 'PUT',
    path: '/setup/v1/locations/{id}/settings/scope/{settingsScope}',
    tags: ['Locations'],
    summary: 'Update Location Scope',
    description:
      '<p>Use this endpoint to <b>Update</b> a business locations online booking settings scope. A valid business <b>location id</b> is required.</p>\r\n<p>\r\n  <b>settingsScope</b> values are <b>0 = company scope, 1 = business location scope</b>. To inherit the online settings defined in the primary business location, then use value = 0 for company scope. Otherwise, to override the settings for a specific location then use value = 1 for business location scope. <b>Note</b>: You cannot change the settings scope of the Primary Business Location.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), settingsScope: v.string() }))
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1LocationsIdUploadimage = os
  .route({
    method: 'POST',
    path: '/setup/v1/locations/{id}/uploadimage',
    tags: ['Locations'],
    summary: 'Upload Location Image',
    description:
      '<p>Use this endpoint to <b>Upload</b> an image to a location object. A valid business <b>location id</b> is required. You must convert the image to a <b>base64 encoded string</b> and pass that string as input along with your <b>filename</b>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      imageFileData: v.optional(v.nullable(v.string())),
      imageFileName: v.optional(v.nullable(v.string())),
    }),
  )
  .output(LocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1Resourcegroups = os
  .route({
    method: 'GET',
    path: '/setup/v1/resourcegroups',
    tags: ['ResourceGroups'],
    summary: 'List Resource Groups',
    description:
      '<p>Use this endpoint to <b>List Resource Groups</b> for the specified location. If not specified, the business location defaults to the primary business location. <b>Name</b> is a required field.</p>\r\n<p>Use the offset and limit parameters to control the page start and size. Default offset is 0, limit is 20, maximum is 100. Use the query parameters to filter the results further.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      locationId: v.optional(v.string()),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ResourceGroupListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1Resourcegroups = os
  .route({
    method: 'POST',
    path: '/setup/v1/resourcegroups',
    tags: ['ResourceGroups'],
    summary: 'Create Resource Group',
    description:
      '<p>Use this endpoint to <b>Create</b> a resourceGroup object. Resource groups are used to categorize your resources.</p>',
    successDescription: 'Success',
  })
  .input(ResourceGroupInputModelSchema)
  .output(ResourceGroupViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ResourcegroupsId = os
  .route({
    method: 'GET',
    path: '/setup/v1/resourcegroups/{id}',
    tags: ['ResourceGroups'],
    summary: 'Get Resource Group',
    description:
      "<p>Use this endpoint to return a <b>Resource Group</b> object. A valid <b>resourceGroup id</b> is required. Find resourceGroup id's by using the <i>GET setup/v1/resourceGroups</i> endpoint.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceGroupViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ResourcegroupsId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/resourcegroups/{id}',
    tags: ['ResourceGroups'],
    summary: 'Update Resource Group',
    description:
      '<p>Use this endpoint to <b>Update</b> a resourceGroup object. A valid <b>resourceGroup id</b> is required. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      description: v.optional(v.nullable(v.string())),
      email: v.optional(v.nullable(v.string())),
      name: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ResourceGroupViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ResourcegroupsId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/resourcegroups/{id}',
    tags: ['ResourceGroups'],
    summary: 'Delete Resource Group',
    description:
      '<p>Use this endpoint to <b>Delete</b> a resourceGroup object. A valid <b>resourceGroup id</b> is required. The resource group is not permanently deleted and can be recovered by using the <i>PUT ​/setup​/v1​/resourcegroups​/{id}​/recover</i> endpoint.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceGroupViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ResourcegroupsIdRecover = os
  .route({
    method: 'PUT',
    path: '/setup/v1/resourcegroups/{id}/recover',
    tags: ['ResourceGroups'],
    summary: 'Recover Resource Group',
    description:
      '<p>Use this endpoint to <b>Recover</b> a deleted resourceGroup object. A valid <b>resourceGroup id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1Resources = os
  .route({
    method: 'GET',
    path: '/setup/v1/resources',
    tags: ['Resources'],
    summary: 'List Resources',
    description:
      '<p>Use this endpoint to return a <b>List of Resources</b>. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: 'resource object',
  })
  .input(
    v.object({
      locationId: v.optional(v.string()),
      resourceGroupId: v.optional(v.string()),
      email: v.optional(v.string()),
      name: v.optional(v.string()),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      googleAuthReturnUrl: v.optional(v.string()),
      outlookAuthReturnUrl: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ResourceListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1Resources = os
  .route({
    method: 'POST',
    path: '/setup/v1/resources',
    tags: ['Resources'],
    summary: 'Create Resource',
    description:
      '<p>Use this endpoint to <b>Create</b> a new resource.</p>\r\n<p>Required Fields: <b>Email Address</b> and <b>Name</b></p>\r\n<p>Providing a single or many serviceId(s) in the service array will result the resource explicitly being available to provide those services only. While passing in an empty array will result in all services being available to the resources. This includes all company and business scoped services. See the <i>POST ​/setup​/v1​/resources​/{id}​/services</i> endpoint for details about explicitly linking services.</p>\r\n<p>Set the resource availability type by using the <b>recurringAvailability</b> flag. Set recurringAvailability to <b>True</b> for <b>Weekly Availability</b> or <b>False</b> for <b>Resource Allocations</b>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      googleAuthReturnUrl: v.optional(v.string()),
      outlookAuthReturnUrl: v.optional(v.string()),
      address: v.optional(AddressInputModelSchema),
      availability: v.optional(AvailabilityInputModelSchema),
      contact: v.optional(ContactInputModelSchema),
      customFields: v.optional(CustomFieldInputModelSchema),
      description: v.optional(v.nullable(v.string())),
      email: v.optional(v.nullable(v.string())),
      groupId: v.optional(v.nullable(v.string())),
      locationId: v.optional(v.nullable(v.string())),
      name: v.optional(v.nullable(v.string())),
      options: v.optional(ResourceOptionsInputModelSchema),
      recurringAvailability: v.optional(v.nullable(v.boolean())),
      serviceIds: v.optional(v.nullable(v.array(v.string()))),
      timezoneId: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ResourcesAllocationsId = os
  .route({
    method: 'GET',
    path: '/setup/v1/resources/allocations/{id}',
    tags: ['Resources'],
    summary: 'Get Allocation',
    description:
      '<p>Use this endpoint to return a <b>Resource Allocation</b>. A valid <b>resourceAllocation id</b> is required. </p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceAllocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ResourcesAllocationsId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/resources/allocations/{id}',
    tags: ['Resources'],
    summary: 'Update Allocation',
    description:
      '<p>Use this endpoint to <b>Update</b> a resource allocation. A valid <b>resourceAllocation id</b> is required. Refer to the <i>POST /setup/v1/resources/{id}/allocations</i> endpoint for details.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      endDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      endTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      reason: v.optional(v.nullable(v.string())),
      repeat: v.optional(RepeatInputModelSchema),
      repeats: v.optional(v.nullable(v.boolean())),
      startDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      startTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(ResourceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ResourcesAllocationsId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/resources/allocations/{id}',
    tags: ['Resources'],
    summary: 'Delete Allocation',
    description:
      '<p>Use this endpoint to <b>Delete</b> a Resource Allocation. A valid <b>resourceAllocation id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ResourcesBlockId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/resources/block/{id}',
    tags: ['Resources'],
    summary: 'Update Block',
    description:
      '<p>Use this endpoint to <b>Update</b> a Resource Block. A valid <b>resourceBlock id</b> is required. Refer to the <i>POST ​/setup​/v1​/resources​/{id}​/block</i> endpoint for fieldnames and details.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      allDay: v.optional(v.nullable(v.boolean())),
      endDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      endTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      reason: v.optional(v.nullable(v.string())),
      repeat: v.optional(RepeatInputModelSchema),
      repeats: v.optional(v.nullable(v.boolean())),
      startDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      startTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(ResourceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ResourcesBlockId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/resources/block/{id}',
    tags: ['Resources'],
    summary: 'Delete Block',
    description:
      '<p>Use this endpoint to <b>Delete</b> a Resource Block. A valid <b>resourceBlock id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ResourcesBlocksId = os
  .route({
    method: 'GET',
    path: '/setup/v1/resources/blocks/{id}',
    tags: ['Resources'],
    summary: 'Get Block',
    description:
      '<p>Use this endpoint to <b>Get</b> a Resource Block. A valid <b>resourceBlock id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1ResourcesBulk = os
  .route({
    method: 'POST',
    path: '/setup/v1/resources/bulk',
    tags: ['Resources'],
    summary: 'Create Resources Bulk',
    description:
      '<p>Use this endpoint to <b>Bulk Create</b> resources. Valid <b>resource ids</b> are required. The posted list of resources cannot exceed 100 resource objects per transaction for performance purposes.</p>\r\n<p>Required Fields: <b>Email Address</b> and <b>Name</b></p>\r\n<p>Providing a single or many serviceId(s) in the service array will result the resource explicitly being available to provide those services only. While passing in an empty array will result in all services being available to the resources. This includes all company and business scoped services. See the <i>POST ​/setup​/v1​/resources​/{id}​/services</i> endpoint for details about explicitly linking services.</p>\r\n<p>Set the resource availability type by using the <b>recurringAvailability</b> flag. Set recurringAvailability to <b>True</b> for <b>Weekly Availability</b> or <b>False</b> for <b>Resource Allocations</b>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      googleAuthReturnUrl: v.optional(v.string()),
      outlookAuthReturnUrl: v.optional(v.string()),
      resources: v.optional(v.nullable(v.array(ResourceInputModelSchema))),
    }),
  )
  .output(v.array(ResourceViewModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ResourcesBulk = os
  .route({
    method: 'PUT',
    path: '/setup/v1/resources/bulk',
    tags: ['Resources'],
    summary: 'Update Resources Bulk',
    description:
      "<p>Use this endpoint to <b>Bulk Update</b> resources. Valid <b>resource id's</b> are required. The list of resources cannot exceed 100 resource objects per transaction for performance purposes.</p>\r\n<p>Required Fields: <b>Email Address</b> and <b>Name</b></p>\r\n<p>Providing a single or many serviceId(s) in the service array will result the resource explicitly being available to provide those services only. While passing in an empty array will result in all services being available to the resources. This includes all company and business scoped services. See the <i>POST ​/setup​/v1​/resources​/{id}​/services</i> endpoint for details about explicitly linking services.</p>\r\n<p>Set the resource availability type by using the <b>recurringAvailability</b> flag. Set recurringAvailability to <b>True</b> for <b>Weekly Availability</b> or <b>False</b> for <b>Resource Allocations</b>.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      googleAuthReturnUrl: v.optional(v.string()),
      outlookAuthReturnUrl: v.optional(v.string()),
      resources: v.optional(v.nullable(v.array(ResourceBulkUpdateModelSchema))),
    }),
  )
  .output(v.array(ResourceViewModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ResourcesTimezones = os
  .route({
    method: 'GET',
    path: '/setup/v1/resources/timezones',
    tags: ['Resources'],
    summary: 'Get Time Zones',
    description: '<p>Use this endpoint to return a <b>List of Time Zones</b>.</p>',
    successDescription: 'Success',
  })
  .output(SystemTimezoneViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ResourcesId = os
  .route({
    method: 'GET',
    path: '/setup/v1/resources/{id}',
    tags: ['Resources'],
    summary: 'Get Resource',
    description:
      "<p>Use this endpoint to return a <b>Resource</b> object. A valid <b>resource id</b> is required. Find resource id's by using the: <i>GET /setup/v1/resources</i> endpoint.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      googleAuthReturnUrl: v.optional(v.string()),
      outlookAuthReturnUrl: v.optional(v.string()),
    }),
  )
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ResourcesId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/resources/{id}',
    tags: ['Resources'],
    summary: 'Update Resource',
    description:
      '<p>Use this endpoint to <b>Update</b> a resource. A valid <b>resource id</b> is required.</p>\r\n<p>Required Fields: <b>Email Address</b> and <b>Name</b></p>\r\n<p>Providing a single or many serviceId(s) in the service array will result the resource explicitly being available to provide those services only. While passing in an empty array will result in all services being available to the resources. This includes all company and business scoped services. See the <i>POST ​/setup​/v1​/resources​/{id}​/services</i> endpoint for details about explicitly linking services.</p>\r\n<p>Set the resource availability type by using the <b>recurringAvailability</b> flag. Set recurringAvailability to <b>True</b> for <b>Weekly Availability</b> or <b>False</b> for <b>Resource Allocations</b>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      googleAuthReturnUrl: v.optional(v.string()),
      outlookAuthReturnUrl: v.optional(v.string()),
      address: v.optional(AddressUpdateModelSchema),
      availability: v.optional(AvailabilityInputModelSchema),
      contact: v.optional(ContactUpdateModelSchema),
      customFields: v.optional(CustomFieldUpdateModelSchema),
      description: v.optional(v.nullable(v.string())),
      email: v.optional(v.nullable(v.string())),
      groupId: v.optional(v.nullable(v.string())),
      locationId: v.optional(v.nullable(v.string())),
      name: v.optional(v.nullable(v.string())),
      options: v.optional(ResourceOptionsUpdateModelSchema),
      recurringAvailability: v.optional(v.nullable(v.boolean())),
      serviceIds: v.optional(v.nullable(v.array(v.string()))),
      timezoneId: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ResourcesId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/resources/{id}',
    tags: ['Resources'],
    summary: 'Delete Resource',
    description:
      '<p>Use this endpoint to <b>Delete</b> a resource. The resource is not permanently deleted and can be recovered. A valid <b>resource id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ResourcesIdAllocations = os
  .route({
    method: 'GET',
    path: '/setup/v1/resources/{id}/allocations',
    tags: ['Resources'],
    summary: 'List Resource Allocations',
    description:
      "<p>Use this endpoint to return a list of <b>Resource Allocations</b> for a specified resource. We recommend using allocations if a resource's schedule changes frequently from day to day or week to week. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>",
    successDescription: 'resource allocation objects',
  })
  .input(
    v.object({
      id: v.string(),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ResourceAllocationListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1ResourcesIdAllocations = os
  .route({
    method: 'POST',
    path: '/setup/v1/resources/{id}/allocations',
    tags: ['Resources'],
    summary: 'Create Allocation',
    description:
      '<p>Use this endpoint to <b>Create</b> a resource allocation for a resource. A valid <b>resource id</b> is required.</p>\r\n<p>Required fields: <b>startDate, endDate, startTime, endTime</b> and <b>reason</b>. Resource allocations can be set to specific time ranges or for the whole day by setting startTime=0 and endTime=2400. They can repeat for a specific date range instance or set to repeat at a specified frequency.</p>\r\n<p>\r\n  <b>Repeat object: (repeats = true)</b>\r\n</p>\r\n<p>The <b>frequency</b> can be set to a value of <b>D, W or M </b>for <b>Day, Week</b> or <b>Month</b> respectively.</p>\r\n<p>Use the <b>interval</b> property to specify the interval that the allocation repeats. For example, an interval of 2 for a weekly allocation means that the allocation will repeat every 2nd week beginning at the day specified. A daily allocation with an interval of 10 means the allocation will repeat every 10 days. The interval property applies to all repeat frequencies.  <b>If using the repeat functionality an interval value is required</b>.</p>\r\n<p>\r\n  <b>DAILY ALLOCATIONS</b>: Will repeat for each day of the week for the date range specified for the interval specified.  An interval value of “1” repeats every day, and an interval value of “3” is every 3rd day.</p>\r\n<p>\r\n  <b>WEEKLY ALLOCATIONS</b>: Will repeat only on the specified days of the week for the date range specified. For weekly the <b>frequency</b> is required and should be set to <b>“W”</b>. You must specify the <b>“weekdays”</b> parameter. Weekdays are expressed as a string of digits with each single digit in the string representing a day of the week. The possible values are <b>0,1,2,3,4,5,6</b> where <b>0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday</b>.  For example, a weekly frequency with an interval of “1”, and an entry of weekdays = “24”, will repeat each week on Tuesday and Thursday for the duration of the allocation date range.</p>\r\n<p>\r\n  <b>MONTHLY ALLOCATIONS</b>: Will repeat either on the day of the month specified in the <b>monthDay</b> property or on the day of the week and week of the month specified by the <b>monthType</b> property.  In both cases <b>frequency</b> is required and should be set to <b>“M”</b>, monthly. <b>monthDay</b> is the day of the month you want allocated.  If monthDay=’15’ this means to allocate the 15th of every month in the date range requested. Using monthDay in conjunction with monthType addresses “day of the week and week of the month” scenario.  There are two possible values for monthType: <b>D for Day of Month</b> or <b>W for Week of Month.</b> For <b>monthType D</b>, monthDay value must be between 1 and 31. It is the day of the month to repeat on.  For <b>monthType M</b>, monthDay value contains 2 digits:  day of week (0-6), (0,1,2,3,4,5,6 where 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday) and week of month (1-5). 1 being the first week, 2 being the second. The third Thursday of the month is depicted as a monthType=”M” and monthDay=”43”.</p>\r\n<p>\r\n  <b>Repeats will end on the date specified by the end date.</b>\r\n</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      endDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      endTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      reason: v.optional(v.nullable(v.string())),
      repeat: v.optional(RepeatInputModelSchema),
      repeats: v.optional(v.nullable(v.boolean())),
      startDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      startTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(ResourceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ResourcesIdAvailability = os
  .route({
    method: 'GET',
    path: '/setup/v1/resources/{id}/availability',
    tags: ['Resources'],
    summary: 'List Weekly Availability',
    description:
      "<p>Use this endpoint to view the <b>Weekly Availability</b> for a resource. The displayed available times are represented in the resource's timezone. The resource timezone can be set to any world timezone. If not provided, by default it is set to the Business timezone.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceAvailabilityViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ResourcesIdAvailability = os
  .route({
    method: 'PUT',
    path: '/setup/v1/resources/{id}/availability',
    tags: ['Resources'],
    summary: 'Update Weekly Availability',
    description:
      '<p>Use this endpoint to <b>Update</b> resource weekly availability. A valid <b>resource id</b> is required. The availability day entries are created when a resource object is created.</p>\r\n<p>To update weekly availability hours, all days of the week must be provided. Days are defined as <b>sun, mon, tue, wed, thu, fri</b> and <b>sat</b>. The <b>startTime</b> and <b>endTime</b> fields are entered in <b>military format. e.g., 800 is 8:00am, 2230 is 10:30pm</b>. We support 24-hour availability, set startTime=0 and endTime=2400. To set a whole day as unavailable, set both the startTime and endTime to 0.</p>\r\n<p>If you require times in between specified hours to be unavailable, use the resource blocks endpoints. Times entered represent the timezone of the resource. Resources can be set to any world timezone. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      fri: v.optional(WeekDayInputModelSchema),
      mon: v.optional(WeekDayInputModelSchema),
      sat: v.optional(WeekDayInputModelSchema),
      sun: v.optional(WeekDayInputModelSchema),
      thu: v.optional(WeekDayInputModelSchema),
      tue: v.optional(WeekDayInputModelSchema),
      wed: v.optional(WeekDayInputModelSchema),
    }),
  )
  .output(ResourceAvailabilityViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1ResourcesIdBlock = os
  .route({
    method: 'POST',
    path: '/setup/v1/resources/{id}/block',
    tags: ['Resources'],
    summary: 'Create Block',
    description:
      '<p>Use this endpoint to <b>Create</b> a Resource Block. A valid <b>resource id</b> is required.</p>\r\n<p>Required fields: <b>startDate, endDate, startTime, endTime</b> and <b>reason</b>.</p>\r\n<p>Resource blocks can be set to specific time ranges or for the whole day. Use the <b>AllDay</b> setting to create an all-day block. <b>AllDay</b> will automatically set startTime to 0 and endTime to 2400.</p>\r\n<p>Resource blocks can be for a specific date range instance or set to repeat at a specified frequency. </p>\r\n<p>\r\n  <b>Repeat object: (repeats = true)</b>\r\n</p>\r\n<p>The <b>frequency</b> can be set to a value of <b>D, W or M</b> for <b>Day, Week</b> or <b>Month</b> respectively.</p>\r\n<p>Use the <b>interval</b> property to specify the interval that the block repeats. For example, an interval of 2 for a weekly block means that the block will repeat every 2nd week beginning at the day specified. A daily block with an interval of 10 means the block will repeat every 10 days. The interval property applies to all repeat frequencies. <b>If using the repeat functionality an interval value is required</b>.</p>\r\n<p>\r\n  <b>DAILY BLOCKS</b>: Will repeat for each day of the week for the date range specified for the interval specified.  An interval value of “1” repeats every day, and an interval value of “3” is every 3rd day.</p>\r\n<p>\r\n  <b>WEEKLY BLOCKS</b>: Will repeat only on the specified days of the week for the date range specified. For weekly the <b>frequency</b> is required and should be set to <b>“W”</b>.  You must specify the <b>weekdays</b> parameter. Weekdays are expressed as a string of digits with each single digit in the string representing a day of the week. The possible values are <b>0,1,2,3,4,5,6</b> where <b>0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday</b>. For example, a weekly frequency with an interval of “1”, and an entry of weekdays = “24”, will repeat each week on Tuesday and Thursday for the duration of the block date range.</p>\r\n<p>\r\n  <b>MONTHLY BLOCKS</b>: Will repeat either on the day of the month specified in the <b>monthDay</b> property or on the day of the week and week of the month specified by the <b>monthType</b> property.  In both cases <b>frequency</b> is required and should be set to <b>“M”</b>, monthly, <b>monthDay</b> is the day of the month you want blocked.  If monthDay=’15’ this means to block the 15th of every month in the date range requested. Using monthDay in conjunction with monthType addresses “day of the week and week of the month” scenario.  There are two possible values for monthType: <b>D for Day of Month</b> or <b>W for Week of Month.</b> For <b>monthType D</b>, monthDay value must be between 1 and 31. It is the day of the month to repeat on. For <b>monthType M</b>, monthDay value contains 2 digits: day of week (0-6), (0,1,2,3,4,5,6 where 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday) and week of month (1-5). 1 being the first week, 2 being the second. The third Thursday of the month is depicted as a monthType=”M” and monthDay=”43”. </p>\r\n<p>\r\n  <b>Repeats will end on the date specified by the end date.</b>\r\n</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      allDay: v.optional(v.nullable(v.boolean())),
      endDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      endTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      reason: v.optional(v.nullable(v.string())),
      repeat: v.optional(RepeatInputModelSchema),
      repeats: v.optional(v.nullable(v.boolean())),
      startDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      startTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(ResourceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ResourcesIdBlocks = os
  .route({
    method: 'GET',
    path: '/setup/v1/resources/{id}/blocks',
    tags: ['Resources'],
    summary: 'List Resource Blocks',
    description:
      '<p>Use this endpoint to return a list of <b>Resource Blocks</b>. A valid <b>resource id</b> is required. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: "resource block object's",
  })
  .input(
    v.object({
      id: v.string(),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ResourceBlockListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddress = os
  .route({
    method: 'GET',
    path: '/setup/v1/resources/{id}/calendar/auth/google/{googleEmailAddress}',
    tags: ['Resources'],
    summary: 'Get Resource Google URL',
    description:
      '<p>Use this endpoint to return the <b>Resources Google Calendar Authorization URL</b>. A valid <b>resource id</b> and <b>Google Email Address</b> are required.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      googleEmailAddress: v.string(),
      googleAuthReturnUrl: v.optional(v.string()),
    }),
  )
  .output(CalendarAuthViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddress = os
  .route({
    method: 'GET',
    path: '/setup/v1/resources/{id}/calendar/auth/outlook/{outlookEmailAddress}',
    tags: ['Resources'],
    summary: 'Get Resource Outlook URL',
    description:
      '<p>Use this endpoint to return the <b>Resources Outlook Calendar Authorization URL</b>. A valid <b>resource id</b> and <b>Outlook Email Address</b> are required.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      outlookEmailAddress: v.string(),
      outlookAuthReturnUrl: v.optional(v.string()),
    }),
  )
  .output(CalendarAuthViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ResourcesIdDeleteimage = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/resources/{id}/deleteimage',
    tags: ['Resources'],
    summary: 'Delete Resource Image',
    description:
      '<p>Use this endpoint to permanently <b>Delete</b> a previously uploaded resource image. A valid <b>resource id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ResourcesIdReassignAppointmentsResourceId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/resources/{id}/reassign/appointments/{resourceId}',
    tags: ['Resources'],
    summary: 'Reassign Resource',
    description:
      "<p>Use this endpoint to <b>Reassign</b> appointments from one resource to another. If the startDate is not supplied, the default is today's date + 1 day; If the endDate is not supplied, all future appointments from the start date will be reassigned. If the calendar id is not supplied the default is the primary calendar of the location.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      resourceId: v.string(),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      calendarId: v.optional(v.string()),
    }),
  )
  .output(v.array(AppointmentViewModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ResourcesIdRecover = os
  .route({
    method: 'PUT',
    path: '/setup/v1/resources/{id}/recover',
    tags: ['Resources'],
    summary: 'Recover Resource',
    description:
      '<p>Use this endpoint to <b>Recover</b> a deleted resource. A valid <b>resource id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      googleAuthReturnUrl: v.optional(v.string()),
      outlookAuthReturnUrl: v.optional(v.string()),
    }),
  )
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1ResourcesIdServices = os
  .route({
    method: 'POST',
    path: '/setup/v1/resources/{id}/services',
    tags: ['Resources'],
    summary: 'Create Linked Services',
    description:
      '<p>Use this endpoint to explicitly <b>Link Services</b> to a Resource. A valid <b>resource id</b> is required.</p>\r\n<p>\r\n  <b>Note:</b> By default, the services array is empty which signifies that all services are provided by the resource. Linking services here will add to the linked service(s) array available to this resource. This will limit the services available to the resource.</p>\r\n<p>You cannot post services that already exist in the array, you can only add new ones. Use the <i>PUT ​/setup​/v1​/resources​/{id}​/services</i> endpoint to update the entire list.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ResourcesIdServices = os
  .route({
    method: 'PUT',
    path: '/setup/v1/resources/{id}/services',
    tags: ['Resources'],
    summary: 'Update Linked Services',
    description:
      '<p>Use this endpoint to <b>Update</b> the linked services of a Resource. A valid <b>resource id</b> is required.</p>\r\n<p>Updating services with this endpoint will update the linked services available to the resource. Only those services will be available to the resource.</p>\r\n<p>\r\n  <b>Note:</b> This is a destructive process, any existing linked services will be removed and replaced with the list of services supplied here. Provide the resources complete list of services when using this endpoint.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ResourcesIdServices = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/resources/{id}/services',
    tags: ['Resources'],
    summary: 'Delete Linked Services',
    description:
      '<p>Use this endpoint to <b>Delete</b> linked services from a Resource, i.e. unlink the services. A valid <b>resource id</b> is required. Once deleted, all services become available to the resource.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1ResourcesIdUploadimage = os
  .route({
    method: 'POST',
    path: '/setup/v1/resources/{id}/uploadimage',
    tags: ['Resources'],
    summary: 'Upload Resource Image',
    description:
      '<p>Use this endpoint to <b>Upload</b> a resource image to the resource. A valid <b>resource id</b> is required. You must convert the image to a <b>base64 encoded string</b> and pass that string as input along with your <b>filename</b>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      imageFileData: v.optional(v.nullable(v.string())),
      imageFileName: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ResourceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1Servicegroups = os
  .route({
    method: 'GET',
    path: '/setup/v1/servicegroups',
    tags: ['ServiceGroups'],
    summary: 'List Service Groups',
    description:
      '<p>Use this endpoint to return a list of <b>Service Groups</b> for the requested location. If no business location is specified it will default to the Primary Business Location of the company. Use the offset and limit parameters to control the page start and size. Default offset is 0, limit is 20, maximum is 100. Use the other query parameters to filter the results further.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      locationId: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ServiceGroupListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1Servicegroups = os
  .route({
    method: 'POST',
    path: '/setup/v1/servicegroups',
    tags: ['ServiceGroups'],
    summary: 'Create Service Group',
    description:
      '<p>Use this endpoint to <b>Create</b> a Service Group. If no locationId is specified in the body, the business location will default to the primary business location. Service groups are used to categorize services. Service groups are optional and only make sense if you have multiple services that will be easier read if categorized. Only the service group Type of 0 is supported by the API. It defaults to 0 if not supplied.</p>',
    successDescription: 'Success',
  })
  .input(ServiceGroupInputModelSchema)
  .output(ServiceGroupViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ServicegroupsId = os
  .route({
    method: 'GET',
    path: '/setup/v1/servicegroups/{id}',
    tags: ['ServiceGroups'],
    summary: 'Get Service Group',
    description:
      "<p>Use this endpoint to return a <b>Service Group</b> object. A valid <b>serviceGroup id</b> is required. Find service group id's by using the <i>GET /setup/v1/serviceGroups</i> endpoint.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ServiceGroupViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ServicegroupsId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/servicegroups/{id}',
    tags: ['ServiceGroups'],
    summary: 'Update Service Group',
    description:
      '<p>Use this endpoint to <b>Update</b> a Service Group object. A valid <b>serviceGroup id</b> is required. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      description: v.optional(v.nullable(v.string())),
      locationId: v.optional(v.nullable(v.string())),
      name: v.optional(v.nullable(v.string())),
      type: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(ServiceGroupViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ServicegroupsId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/servicegroups/{id}',
    tags: ['ServiceGroups'],
    summary: 'Delete Service Group',
    description:
      '<p>Use this endpoint to <b>Delete</b> a Service Group object. A valid <b>serviceGroup id</b> is required. The service group is not permanently deleted and can be recovered by using the <i>PUT ​/setup​/v1​/servicegroups​/{id}​/recover</i> endpoint.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ServiceGroupViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ServicegroupsIdRecover = os
  .route({
    method: 'PUT',
    path: '/setup/v1/servicegroups/{id}/recover',
    tags: ['ServiceGroups'],
    summary: 'Recover Service Group',
    description:
      '<p>Use this endpoint to <b>Recover</b> a deleted Service Group. A valid <b>serviceGroup id</b> is required. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ServiceGroupViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1Services = os
  .route({
    method: 'GET',
    path: '/setup/v1/services',
    tags: ['Services'],
    summary: 'List Services',
    description:
      '<p>Use this endpoint to return a <b>List of Service</b>. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      locationId: v.optional(v.string()),
      serviceGroupId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ServiceListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1Services = os
  .route({
    method: 'POST',
    path: '/setup/v1/services',
    tags: ['Services'],
    summary: 'Create Service',
    description:
      '<p>Use this endpoint to <b>Create</b> a new service. If not specified, the business location defaults to the primary business location. Note: Posting a service to the Primary Business Location will scope as company scoped and make the service available to all locations. If you want a service to only be available from a specific location, include the business location id.</p>\r\n<p>Required fields: <b>Name</b> and <b>Duration</b></p>\r\n<p>The service <b>Type</b> is either, <b>1 = Appointment</b> or <b>2 = Event</b>. Default is 1 if not specified.</p>\r\n<p>For type = 1, Appointments - Create an availability entry for each weekday to provide the service for. <b>All days of the week must be provided when adding service availability.</b> Days are defined as <b>sun, mon, tue, wed, thu, fri</b> and <b>sat</b>. Start and End Times are entered in military format. e.g., 800 is 8:00am, 2230 is 10:30pm. If not provided, it defaults to the primary location business hours.</p>\r\n<p>We support 24-hour availability, set startTime=0 and endTime=2400. To set a whole day as unavailable, set both the startTime and endTime to 0. If you require times in between specified hours to be unavailable, use the service block endpoint at: <i>POST ​/setup​/v1​/services​/{id}​/block</i>.</p>\r\n<p>For type = 2, Events - Create service allocations for their availability. Refer to the: <i>POST /setup​/v1​/services​/{id}​/allocations</i> to set up service allocations for the event.</p>\r\n<p>Options are available for customer selected durations, for details: <a href="https://docs.onsched.com/docs/services-overview#variable-duration">Variable Duration Overview</a></p>\r\n<p>Additional parameters include but are not limited to bookingLimit, maxCapacity and maxGroupSize. For details: <a href="https://docs.onsched.com/docs/service-max-capacity">Service Limits Overview</a></p>',
    successDescription: 'Success',
  })
  .input(ServiceInputModelSchema)
  .output(ServiceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ServicesAllocationsId = os
  .route({
    method: 'GET',
    path: '/setup/v1/services/allocations/{id}',
    tags: ['Services'],
    summary: 'Get Allocation',
    description:
      '<p>Use this endpoint to <b>Get a Service Allocation</b>. A valid <b>serviceAllocation id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ServiceAllocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ServicesAllocationsId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/services/allocations/{id}',
    tags: ['Services'],
    summary: 'Update Allocation',
    description:
      '<p>Use this endpoint to <b>Update</b> a service allocation. A valid <b>serviceAllocation id</b> is required. Refer to the <i>POST /setup/v1/services/{id}/allocations</i> endpoint for fields names and details.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      bookingLimit: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      endDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      endTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      locationId: v.optional(v.nullable(v.string())),
      reason: v.optional(v.nullable(v.string())),
      repeat: v.optional(RepeatInputModelSchema),
      repeats: v.optional(v.nullable(v.boolean())),
      resourceId: v.optional(v.nullable(v.string())),
      startDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      startTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(ServiceAllocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ServicesAllocationsId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/services/allocations/{id}',
    tags: ['Services'],
    summary: 'Delete Allocation',
    description:
      '<p>Use this endpoint to permanently <b>Delete</b> a service allocation. A valid <b>serviceAllocation id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ServiceAllocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ServicesBlockId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/services/block/{id}',
    tags: ['Services'],
    summary: 'Update Block',
    description:
      '<p>Use this endpoint to <b>Update</b> a Service Block. A valid <b>serviceBlock id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      endDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      endTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      reason: v.optional(v.nullable(v.string())),
      repeat: v.optional(RepeatUpdateModelSchema),
      repeats: v.optional(v.nullable(v.boolean())),
      startDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      startTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(ServiceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ServicesBlockId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/services/block/{id}',
    tags: ['Services'],
    summary: 'Delete Block',
    description:
      '<p>Use this endpoint to permanently <b>Delete</b> a Service Block. A valid <b>serviceBlock id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ServicesBlocksId = os
  .route({
    method: 'GET',
    path: '/setup/v1/services/blocks/{id}',
    tags: ['Services'],
    summary: 'Get Block',
    description:
      '<p>Use this endpoint to <b>Get a Service Block</b>. A valid <b>serviceBlock id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ResourceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1ServicesCalendar = os
  .route({
    method: 'POST',
    path: '/setup/v1/services/calendar',
    tags: ['Services'],
    summary: 'Link Service to Calendar',
    description: '<p>Use this endpoint to <b>Link a Service</b> to a calendar. </p>',
    successDescription: 'Success',
  })
  .input(ServiceCalendarInputModelSchema)
  .output(ServiceCalendarViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ServicesCalendarId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/services/calendar/{id}',
    tags: ['Services'],
    summary: 'Delete Service Links',
    description:
      '<p>Use this endpoint to <b>Delete</b> service links from the calendar specified. A valid <b>calendar id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ServiceCalendarViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ServicesId = os
  .route({
    method: 'GET',
    path: '/setup/v1/services/{id}',
    tags: ['Services'],
    summary: 'Get Service',
    description:
      "<p>Use this endpoint to return a <b>Service</b> object. A valid <b>service id</b> is required. Find service id's by using the <i>GET /setup/v1/services</i> endpoint.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ServiceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ServicesId = os
  .route({
    method: 'PUT',
    path: '/setup/v1/services/{id}',
    tags: ['Services'],
    summary: 'Update Service',
    description:
      '<p>Use this endpoint to <b>Update</b> a service object. A valid <b>service id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      availability: v.optional(AvailabilityInputModelSchema),
      bookingInterval: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      bookingLimit: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      customFields: v.optional(CustomFieldUpdateModelSchema),
      description: v.optional(v.nullable(v.string())),
      duration: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      fees: v.optional(ServiceFeesUpdateModelSchema),
      locationId: v.optional(v.nullable(v.string())),
      maxCapacity: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      maxGroupSize: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      mediaPageUrl: v.optional(v.nullable(v.string())),
      name: v.optional(v.nullable(v.string())),
      options: v.optional(ServiceOptionsUpdateModelSchema),
      public: v.optional(v.nullable(v.boolean())),
      serviceGroupId: v.optional(v.nullable(v.string())),
      settings: v.optional(ServiceSettingsUpdateModelSchema),
      type: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ServiceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ServicesId = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/services/{id}',
    tags: ['Services'],
    summary: 'Delete Service',
    description:
      '<p>Use this endpoint to <b>Delete</b> a service object. A valid <b>service id</b> is required. The service is not permanently deleted and can be recovered by using the <i>PUT /setup​/v1​/services​/{id}​/recover</i> endpoint.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ServiceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ServicesIdAllocations = os
  .route({
    method: 'GET',
    path: '/setup/v1/services/{id}/allocations',
    tags: ['Services'],
    summary: 'List Service Allocations',
    description:
      '<p>Use this endpoint to return a <b>List of Service Allocations</b> for a specified service. A valid <b>service id</b> is required. Service allocations are used for <b>Event type services only</b> where the events are offered on specific dates and times. Retrieve all allocations for a location by passing in 0 as the service id.</p>\r\n<p>The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: 'service alloaction object',
  })
  .input(
    v.object({
      id: v.string(),
      locationId: v.optional(v.string()),
      resourceId: v.optional(v.string()),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ServiceAllocationListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1ServicesIdAllocations = os
  .route({
    method: 'POST',
    path: '/setup/v1/services/{id}/allocations',
    tags: ['Services'],
    summary: 'Create Allocation',
    description:
      '<p>Use this endpoint to <b>Create</b> a service allocation for a service. A valid <b>service id</b> is required. Service allocations are used for <b>Event type services only</b>. Service allocations allow you to specify the time(s) a service is available as opposed to using weekly availability which represents a weekly schedule, ie: Mon-Fri 9am-5pm.</p>\r\n<p>Required fields: <b>startDate, endDate, startTime, endTime</b> and <b>reason</b>. Service allocations can be set to specific time ranges or for the whole day by setting startTime=0 and endTime=2400. Service allocations can repeat for a specific date range instance or set to repeat at a specified frequency.</p>\r\n<p>\r\n  <b>Repeat object: (repeats = true)</b>\r\n</p>\r\n<p>The <b>frequency</b> can be set to a value of <b>D, W or M</b> for <b>Day, Week</b> or <b>Month</b> respectively.</p>\r\n<p>Use the <b>interval</b> property to specify the interval that the allocation repeats. For example, an interval of 2 for a weekly allocation means that the allocation will repeat every 2nd week beginning at the day specified. A daily allocation with an interval of 10 means the allocation will repeat every 10 days. The interval property applies to all repeat frequencies.  <b>If using the repeat functionality an interval value is required</b>.</p>\r\n<p>\r\n  <b>DAILY ALLOCATIONS</b>: Will repeat for each day of the week for the date range specified for the interval specified.  An interval value of “1” repeats every day, and an interval value of “3” is every 3rd day.</p>\r\n<p>\r\n  <b>WEEKLY ALLOCATIONS</b>: Will repeat only on the specified days of the week for the date range specified. For weekly the <b>frequency</b> is required and should be set to <b>“W”</b>. You must specify the <b>“weekdays”</b> parameter. Weekdays are expressed as a string of digits with each single digit in the string representing a day of the week. The possible values are <b>0,1,2,3,4,5,6</b> where <b>0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday</b>.  For example, a weekly frequency with an interval of “1”, and an entry of weekdays = “24”, will repeat each week on Tuesday and Thursday for the duration of the allocation date range.</p>\r\n<p>\r\n  <b>MONTHLY ALLOCATIONS</b>: Will repeat either on the day of the month specified in the <b>monthDay</b> property or on the day of the week and week of the month specified by the <b>monthType</b> property.  In both cases <b>frequency</b> is required and should be set to <b>“M”</b>, monthly. <b>monthDay</b> is the day of the month you want allocated.  If monthDay=’15’ this means to allocate the 15th of every month in the date range requested. Using monthDay in conjunction with monthType addresses “day of the week and week of the month” scenario.  There are two possible values for monthType: <b>D for Day of Month</b> or <b>W for Week of Month.</b> For <b>monthType D</b>, monthDay value must be between 1 and 31. It is the day of the month to repeat on.  For <b>monthType M</b>, monthDay value contains 2 digits:  day of week (0-6), (0,1,2,3,4,5,6 where 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday) and week of month (1-5). 1 being the first week, 2 being the second. The third Thursday of the month is depicted as a monthType=”M” and monthDay=”43”.</p>\r\n<p>\r\n  <b>Repeats will end on the date specified by the end date.</b>\r\n</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      bookingLimit: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      endDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      endTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      locationId: v.optional(v.nullable(v.string())),
      reason: v.optional(v.nullable(v.string())),
      repeat: v.optional(RepeatInputModelSchema),
      repeats: v.optional(v.nullable(v.boolean())),
      resourceId: v.optional(v.nullable(v.string())),
      startDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      startTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(ServiceAllocationViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1ServicesIdAllocationsBulk = os
  .route({
    method: 'POST',
    path: '/setup/v1/services/{id}/allocations/bulk',
    tags: ['Services'],
    summary: 'Create Allocations Bulk',
    description:
      '<p>Use this endpoint to <b>Create</b> bulk service allocations. A valid <b>service id</b> is required. Use this endpoint only if you need to POST multiple service allocations in one transaction. For details refer to: <a href="POST ​/setup​/v1​/services​/{id}​/allocations">Post Service Allocation</a></p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      serviceAllocations: v.optional(v.nullable(v.array(ServiceAllocationInputModelSchema))),
    }),
  )
  .output(v.array(ServiceAllocationViewModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ServicesIdAvailability = os
  .route({
    method: 'GET',
    path: '/setup/v1/services/{id}/availability',
    tags: ['Services'],
    summary: 'Get Weekly Availability',
    description:
      '<p>Use this endpoint to return the <b>Weekly Service Availability</b> for an appointment service. A valid <b>service id</b> is required. Weekly availability is returned for services where the Type = 1. For event type services, where service Type = 2, refer to the <i>GET ​/setup​/v1​/services​/{id}​/allocations</i> endpoint.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ServiceAvailabilityViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ServicesIdAvailability = os
  .route({
    method: 'PUT',
    path: '/setup/v1/services/{id}/availability',
    tags: ['Services'],
    summary: 'Update Weekly Availability',
    description:
      '<p>Use this endpoint to <b>Update</b> service weekly availability. A valid <b>service id</b> is required. The availability day entries are created when a service object is created.</p>\r\n<p>To update weekly availability hours, all days of the week must be provided. Days are defined as <b>sun, mon, tue, wed, thu, fri</b> and <b>sat</b>. The <b>startTime</b> and <b>endTime</b> fields are entered in <b>military format. e.g., 800 is 8:00am, 2230 is 10:30pm</b>. We support 24-hour availability, set startTime=0 and endTime=2400. To set a whole day as unavailable, set both the startTime and endTime to 0.</p>\r\n<p>If you require times in between specified hours to be unavailable, use the resource blocks endpoints. Times entered represent the timezone of the business location.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      fri: v.optional(WeekDayInputModelSchema),
      mon: v.optional(WeekDayInputModelSchema),
      sat: v.optional(WeekDayInputModelSchema),
      sun: v.optional(WeekDayInputModelSchema),
      thu: v.optional(WeekDayInputModelSchema),
      tue: v.optional(WeekDayInputModelSchema),
      wed: v.optional(WeekDayInputModelSchema),
    }),
  )
  .output(ServiceAvailabilityViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1ServicesIdBlock = os
  .route({
    method: 'POST',
    path: '/setup/v1/services/{id}/block',
    tags: ['Services'],
    summary: 'Create Block',
    description:
      '<p>Use this endpoint to <b>Create</b> a Service Block. A valid <b>service id</b> is required.</p>\r\n<p>Required fields: <b>startDate, endDate, startTime, endTime</b> and <b>reason</b>.</p>\r\n<p>Service blocks can be set to specific time ranges or for the whole day. To block a whole day set startTime to 0 and endTime to 2400.</p>\r\n<p>Service blocks can be for a specific date range instance or set to repeat at a specified frequency. </p>\r\n<p>\r\n  <b>Repeat object: (repeats = true)</b>\r\n</p>\r\n<p>The <b>frequency</b> can be set to a value of <b>D, W or M</b> for <b>Day, Week</b> or <b>Month</b> respectively.</p>\r\n<p>Use the <b>interval</b> property to specify the interval that the block repeats. For example, an interval of 2 for a weekly block means that the block will repeat every 2nd week beginning at the day specified. A daily block with an interval of 10 means the block will repeat every 10 days. The interval property applies to all repeat frequencies. <b>If using the repeat functionality an interval value is required</b>.</p>\r\n<p>\r\n  <b>DAILY BLOCKS</b>: Will repeat for each day of the week for the date range specified for the interval specified.  An interval value of “1” repeats every day, and an interval value of “3” is every 3rd day.</p>\r\n<p>\r\n  <b>WEEKLY BLOCKS</b>: Will repeat only on the specified days of the week for the date range specified. For weekly the <b>frequency</b> is required and should be set to <b>“W”</b>.  You must specify the <b>weekdays</b> parameter. Weekdays are expressed as a string of digits with each single digit in the string representing a day of the week. The possible values are <b>0,1,2,3,4,5,6</b> where <b>0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday</b>. For example, a weekly frequency with an interval of “1”, and an entry of weekdays = “24”, will repeat each week on Tuesday and Thursday for the duration of the block date range.</p>\r\n<p>\r\n  <b>MONTHLY BLOCKS</b>: Will repeat either on the day of the month specified in the <b>monthDay</b> property or on the day of the week and week of the month specified by the <b>monthType</b> property.  In both cases <b>frequency</b> is required and should be set to <b>“M”</b>, monthly, <b>monthDay</b> is the day of the month you want blocked.  If monthDay=’15’ this means to block the 15th of every month in the date range requested. Using monthDay in conjunction with monthType addresses “day of the week and week of the month” scenario.  There are two possible values for monthType: <b>D for Day of Month</b> or <b>W for Week of Month.</b> For <b>monthType D</b>, monthDay value must be between 1 and 31. It is the day of the month to repeat on. For <b>monthType M</b>, monthDay value contains 2 digits: day of week (0-6), (0,1,2,3,4,5,6 where 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday) and week of month (1-5). 1 being the first week, 2 being the second. The third Thursday of the month is depicted as a monthType=”M” and monthDay=”43”.</p>\r\n<p>\r\n  <b>Repeats will end on the date specified by the end date.</b>\r\n</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      endDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      endTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      locationId: v.optional(v.nullable(v.string())),
      reason: v.optional(v.nullable(v.string())),
      repeat: v.optional(RepeatInputModelSchema),
      repeats: v.optional(v.boolean()),
      startDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      startTime: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(ServiceBlockViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ServicesIdBlocks = os
  .route({
    method: 'GET',
    path: '/setup/v1/services/{id}/blocks',
    tags: ['Services'],
    summary: 'List Service Blocks',
    description:
      '<p>Use this endpoint to return a list of <b>Service Blocks</b>. The results are returned in pages. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: "service block object's",
  })
  .input(
    v.object({
      id: v.string(),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(ServiceBlockListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ServicesIdCalendar = os
  .route({
    method: 'GET',
    path: '/setup/v1/services/{id}/calendar',
    tags: ['Services'],
    summary: 'Get Linked Calendar',
    description:
      '<p>Use this endpoint to <b>Get the Linked Calendar</b> for the service requested. A valid <b>service id</b> is required. A service can only be linked to one calendar in a location.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), locationId: v.optional(v.string()) }))
  .output(ServiceCalendarViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetupV1ServicesIdDeleteimage = os
  .route({
    method: 'DELETE',
    path: '/setup/v1/services/{id}/deleteimage',
    tags: ['Services'],
    summary: 'Delete Service Image',
    description:
      '<p>Use this endpoint to permanently <b>Delete</b> a previously uploaded service image. A valid <b>service id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ServiceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetupV1ServicesIdRecover = os
  .route({
    method: 'PUT',
    path: '/setup/v1/services/{id}/recover',
    tags: ['Services'],
    summary: 'Recover Service',
    description:
      '<p>Use this endpoint to <b>Recover</b> a deleted service object. A valid <b>service id</b> is required.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(ServiceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetupV1ServicesIdResources = os
  .route({
    method: 'GET',
    path: '/setup/v1/services/{id}/resources',
    tags: ['Services'],
    summary: 'List Resources for Service',
    description:
      '<p>Use this endpoint to return a list of <b>Resources</b> that provide the requested service. A valid <b>service id</b> is required. Use the offset and limit parameters to control the page start and number of results. Default offset is 0, limit is 20, max is 100. Use the query parameters to filter the results further.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      googleAuthReturnUrl: v.optional(v.string()),
      outlookAuthReturnUrl: v.optional(v.string()),
    }),
  )
  .output(ResourceListViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetupV1ServicesIdUploadimage = os
  .route({
    method: 'POST',
    path: '/setup/v1/services/{id}/uploadimage',
    tags: ['Services'],
    summary: 'Upload Service Image',
    description:
      '<p>Use this endpoint to <b>Upload</b> an image to the service. A valid <b>service id</b> is required. You must convert the image to a <b>base64 encoded string</b> and pass that string as input along with your <b>filename</b>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      imageFileData: v.optional(v.nullable(v.string())),
      imageFileName: v.optional(v.nullable(v.string())),
    }),
  )
  .output(ServiceViewModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
