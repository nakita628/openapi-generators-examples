import { type } from 'arktype'

export const AddressInputModelSchema = type({
  'addressLine1?': 'string | null',
  'addressLine2?': 'string | null',
  'city?': 'string | null',
  'country?': 'string | null',
  'postalCode?': 'string | null',
  'state?': 'string | null',
  '+': 'reject',
})

export type AddressInputModelSchema = typeof AddressInputModelSchema.infer

export const AddressUpdateModelSchema = type({
  'addressLine1?': 'string | null',
  'addressLine2?': 'string | null',
  'city?': 'string | null',
  'country?': 'string | null',
  'postalCode?': 'string | null',
  'state?': 'string | null',
  '+': 'reject',
})

export type AddressUpdateModelSchema = typeof AddressUpdateModelSchema.infer

export const AddressViewModelSchema = type({
  'addressLine1?': 'string | null',
  'addressLine2?': 'string | null',
  'city?': 'string | null',
  'country?': 'string | null',
  'postalCode?': 'string | null',
  'state?': 'string | null',
  '+': 'reject',
})

export type AddressViewModelSchema = typeof AddressViewModelSchema.infer

export const AppointmentAuditViewModelSchema = type({
  'appointmentId?': 'string | null',
  'id?': 'string | null',
  'modificationType?': 'string | null',
  'modifiedBy?': 'string | null',
  'modifiedOn?': 'string | null',
  'notesAfter?': 'string | null',
  'notesBefore?': 'string | null',
  'statusAfter?': 'string | null',
  'statusBefore?': 'string | null',
  '+': 'reject',
})

export type AppointmentAuditViewModelSchema = typeof AppointmentAuditViewModelSchema.infer

export const AppointmentCustomerViewModelSchema = type({
  'appointmentId?': 'string | null',
  'customerId?': 'string | null',
  '+': 'reject',
})

export type AppointmentCustomerViewModelSchema = typeof AppointmentCustomerViewModelSchema.infer

export const CustomFieldViewModelSchema = type({
  'name?': 'string | null',
  'value?': 'string | null',
  '+': 'reject',
})

export type CustomFieldViewModelSchema = typeof CustomFieldViewModelSchema.infer

export const AppointmentResourceViewModelSchema = type({
  'appointmentId?': 'string | null',
  'resourceEmail?': 'string | null',
  'resourceGroupId?': 'string | null',
  'resourceId?': 'string | null',
  'resourceImageUrl?': 'string | null',
  'resourceName?': 'string | null',
  '+': 'reject',
})

export type AppointmentResourceViewModelSchema = typeof AppointmentResourceViewModelSchema.infer

export const AppointmentViewModelSchema = type({
  'auditTrail?': type(type(AppointmentAuditViewModelSchema).array()).or('null'),
  'bookedBy?': 'string | null',
  'businessName?': 'string | null',
  'calendarId?': 'string | null',
  'confirmationNumber?': 'string | null',
  'confirmed?': 'boolean',
  'createDate?': 'string | null',
  'customFields?': type(type({ '[string]': CustomFieldViewModelSchema })).or('null'),
  'customerId?': 'string | null',
  'customerMessage?': 'string | null',
  'customers?': type(type(AppointmentCustomerViewModelSchema).array()).or('null'),
  'date?': 'string | null',
  'dateInternational?': 'string | null',
  'downloadIcsUrl?': 'string | null',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'email?': 'string | null',
  'emailConfirmationSent?': 'string | null',
  'emailReminderSent?': 'string | null',
  'endDateTime?': 'string | null',
  'firstname?': 'string | null',
  'groupSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'string | null',
  'ipAddress?': 'string | null',
  'lastModifiedBy?': 'string | null',
  'lastModifiedOn?': 'string | null',
  'lastname?': 'string | null',
  'latitude?': 'string | null',
  'location?': 'string | null',
  'locationId?': 'string | null',
  'longitude?': 'string | null',
  'name?': 'string | null',
  'notes?': 'string | null',
  'object?': 'string | null',
  'onlineBooking?': 'boolean | null',
  'paymentStatus?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'phone?': 'string | null',
  'phoneExt?': 'string | null',
  'phoneType?': 'string | null',
  'rescheduledId?': 'string | null',
  'resourceEmail?': 'string | null',
  'resourceGroupId?': 'string | null',
  'resourceGroupName?': 'string | null',
  'resourceId?': 'string | null',
  'resourceImageUrl?': 'string | null',
  'resourceName?': 'string | null',
  'resources?': type(type(AppointmentResourceViewModelSchema).array()).or('null'),
  'serviceAllocationId?': 'string | null',
  'serviceId?': 'string | null',
  'serviceImageUrl?': 'string | null',
  'serviceName?': 'string | null',
  'smsConfirmationSent?': 'string | null',
  'smsReminderSent?': 'string | null',
  'startDateTime?': 'string | null',
  'status?': 'string | null',
  'stripeChargeId?': 'string | null',
  'stripeRefundId?': 'string | null',
  'time?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timezone?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'timezoneIana?': 'string | null',
  'timezoneId?': 'string | null',
  '+': 'reject',
})

export type AppointmentViewModelSchema = typeof AppointmentViewModelSchema.infer

export const AppointmentListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(AppointmentViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type AppointmentListViewModelSchema = typeof AppointmentListViewModelSchema.infer

export const AppointmentReminderViewModelSchema = type({
  'emailFirstReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'emailFirstReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'emailSecondReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'emailSecondReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smsFirstReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smsFirstReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smsSecondReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smsSecondReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AppointmentReminderViewModelSchema = typeof AppointmentReminderViewModelSchema.infer

export const AppointmentRemindersInputModelSchema = type({
  'emailFirstReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'emailFirstReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'emailSecondReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'emailSecondReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smsFirstReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'smsFirstReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'smsSecondReminder?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'smsSecondReminderInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AppointmentRemindersInputModelSchema = typeof AppointmentRemindersInputModelSchema.infer

export const AuthorizedCompanyViewModelSchema = type({
  'id?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  '+': 'reject',
})

export type AuthorizedCompanyViewModelSchema = typeof AuthorizedCompanyViewModelSchema.infer

export const AuthorizedCompanyListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(AuthorizedCompanyViewModelSchema).array()).or('null'),
  'email?': 'string | null',
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type AuthorizedCompanyListViewModelSchema = typeof AuthorizedCompanyListViewModelSchema.infer

export const WeekDayInputModelSchema = type({
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type WeekDayInputModelSchema = typeof WeekDayInputModelSchema.infer

export const AvailabilityInputModelSchema = type({
  'fri?': WeekDayInputModelSchema,
  'mon?': WeekDayInputModelSchema,
  'sat?': WeekDayInputModelSchema,
  'sun?': WeekDayInputModelSchema,
  'thu?': WeekDayInputModelSchema,
  'tue?': WeekDayInputModelSchema,
  'wed?': WeekDayInputModelSchema,
  '+': 'reject',
})

export type AvailabilityInputModelSchema = typeof AvailabilityInputModelSchema.infer

export const WeekDayViewModel2Schema = type({
  'displayEndTime?': 'string | null',
  'displayStartTime?': 'string | null',
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type WeekDayViewModel2Schema = typeof WeekDayViewModel2Schema.infer

export const AvailabilityViewModel2Schema = type({
  'fri?': WeekDayViewModel2Schema,
  'mon?': WeekDayViewModel2Schema,
  'sat?': WeekDayViewModel2Schema,
  'sun?': WeekDayViewModel2Schema,
  'thu?': WeekDayViewModel2Schema,
  'tue?': WeekDayViewModel2Schema,
  'wed?': WeekDayViewModel2Schema,
  '+': 'reject',
})

export type AvailabilityViewModel2Schema = typeof AvailabilityViewModel2Schema.infer

export const BusinessDefaultsInputModelSchema = type({
  'autoUpdateCustomer?': 'boolean | null',
  'businessNotification?': 'boolean | null',
  'customerCity?': 'boolean | null',
  'customerState?': 'boolean | null',
  'emailInfo?': 'boolean | null',
  'enableUtcTimezone?': 'boolean | null',
  '+': 'reject',
})

export type BusinessDefaultsInputModelSchema = typeof BusinessDefaultsInputModelSchema.infer

export const BusinessDefaultsUpdateModelSchema = type({
  'autoUpdateCustomer?': 'boolean | null',
  'businessNotification?': 'boolean | null',
  'customerCity?': 'boolean | null',
  'customerState?': 'boolean | null',
  'emailInfo?': 'boolean | null',
  'enableUtcTimezone?': 'boolean | null',
  '+': 'reject',
})

export type BusinessDefaultsUpdateModelSchema = typeof BusinessDefaultsUpdateModelSchema.infer

export const BusinessDefaultsViewModelSchema = type({
  'autoUpdateCustomer?': 'boolean | null',
  'businessNotification?': 'boolean | null',
  'customerCity?': 'boolean | null',
  'customerState?': 'boolean | null',
  'emailInfo?': 'boolean | null',
  'enableUtcTimezone?': 'boolean | null',
  'object?': 'string | null',
  '+': 'reject',
})

export type BusinessDefaultsViewModelSchema = typeof BusinessDefaultsViewModelSchema.infer

export const BusinessHolidayViewModelSchema = type({
  'businessClosed?': 'boolean',
  'holidayName?': 'string | null',
  'id?': 'string | null',
  'publicHolidayId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BusinessHolidayViewModelSchema = typeof BusinessHolidayViewModelSchema.infer

export const BusinessHourInputModelSchema = type({
  'endTime?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'endTime is entered in military format. e.g. 1800 = 6pm end, 2400 = midnight end of day.\r\nFor 24 hours enter startTime = 0 and endTime = 2400',
  ),
  'is24Hours?': type('boolean').describe(
    'If true then available for 24 hours. startTime must be zero and endTime must be 2400.',
  ),
  'isOpen?': type('boolean').describe(
    'If false, then not available entire day, starTime and endTime must both be zero. If true, then available between startTime and endTime.',
  ),
  'startTime?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'startTime is entered in military format. e.g. 0 = midnight start, 900 = 9am start',
  ),
  '+': 'reject',
})

export type BusinessHourInputModelSchema = typeof BusinessHourInputModelSchema.infer

export const BusinessHourViewModelSchema = type({
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'is24Hours?': 'boolean',
  'isOpen?': 'boolean',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type BusinessHourViewModelSchema = typeof BusinessHourViewModelSchema.infer

export const BusinessHoursInputModelSchema = type({
  'fri?': BusinessHourInputModelSchema,
  'mon?': BusinessHourInputModelSchema,
  'sat?': BusinessHourInputModelSchema,
  'sun?': BusinessHourInputModelSchema,
  'thu?': BusinessHourInputModelSchema,
  'tue?': BusinessHourInputModelSchema,
  'wed?': BusinessHourInputModelSchema,
  '+': 'reject',
})

export type BusinessHoursInputModelSchema = typeof BusinessHoursInputModelSchema.infer

export const BusinessHoursUpdateModelSchema = type({
  'fri?': BusinessHourInputModelSchema,
  'mon?': BusinessHourInputModelSchema,
  'sat?': BusinessHourInputModelSchema,
  'sun?': BusinessHourInputModelSchema,
  'thu?': BusinessHourInputModelSchema,
  'tue?': BusinessHourInputModelSchema,
  'wed?': BusinessHourInputModelSchema,
  '+': 'reject',
})

export type BusinessHoursUpdateModelSchema = typeof BusinessHoursUpdateModelSchema.infer

export const BusinessHoursViewModelSchema = type({
  'fri?': BusinessHourViewModelSchema,
  'mon?': BusinessHourViewModelSchema,
  'sat?': BusinessHourViewModelSchema,
  'sun?': BusinessHourViewModelSchema,
  'thu?': BusinessHourViewModelSchema,
  'tue?': BusinessHourViewModelSchema,
  'wed?': BusinessHourViewModelSchema,
  '+': 'reject',
})

export type BusinessHoursViewModelSchema = typeof BusinessHoursViewModelSchema.infer

export const BusinessPermissionViewModelSchema = type({
  'access?': 'string | null',
  'function?': 'string | null',
  'object?': 'string | null',
  'role?': 'string | null',
  '+': 'reject',
})

export type BusinessPermissionViewModelSchema = typeof BusinessPermissionViewModelSchema.infer

export const BusinessPermissionListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(BusinessPermissionViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type BusinessPermissionListViewModelSchema =
  typeof BusinessPermissionListViewModelSchema.infer

export const BusinessServiceViewModelSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'object?': 'string | null',
  'serviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceName?': 'string | null',
  '+': 'reject',
})

export type BusinessServiceViewModelSchema = typeof BusinessServiceViewModelSchema.infer

export const BusinessServiceListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(BusinessServiceViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type BusinessServiceListViewModelSchema = typeof BusinessServiceListViewModelSchema.infer

export const BusinessUserInputModelSchema = type({
  'email?': 'string | null',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'resourceId?': 'string | null',
  'role?': 'string | null',
  'sendRegistrationInvite?': 'boolean',
  '+': 'reject',
})

export type BusinessUserInputModelSchema = typeof BusinessUserInputModelSchema.infer

export const BusinessUserPermissionViewModelSchema = type({
  'access?': 'string | null',
  'function?': 'string | null',
  'object?': 'string | null',
  '+': 'reject',
})

export type BusinessUserPermissionViewModelSchema =
  typeof BusinessUserPermissionViewModelSchema.infer

export const BusinessUserViewModelSchema = type({
  'accountId?': 'string.uuid | null',
  'businessName?': 'string | null',
  'email?': 'string | null',
  'id?': 'string | null',
  'identityAccount?': 'boolean',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  'permissions?': type(type(BusinessUserPermissionViewModelSchema).array()).or('null'),
  'resourceId?': 'string | null',
  'resourceName?': 'string | null',
  'role?': 'string | null',
  '+': 'reject',
})

export type BusinessUserViewModelSchema = typeof BusinessUserViewModelSchema.infer

export const BusinessUserListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(BusinessUserViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type BusinessUserListViewModelSchema = typeof BusinessUserListViewModelSchema.infer

export const BusinessUserUpdateModelSchema = type({
  'email?': 'string | null',
  'name?': 'string | null',
  'resourceId?': 'string | null',
  'role?': 'string | null',
  'sendRegistrationInvite?': 'boolean',
  '+': 'reject',
})

export type BusinessUserUpdateModelSchema = typeof BusinessUserUpdateModelSchema.infer

export const CalendarAuthViewModelSchema = type({
  'calendarAuthUrl?': 'string | null',
  'calendarId?': 'string | null',
  'object?': 'string | null',
  '+': 'reject',
})

export type CalendarAuthViewModelSchema = typeof CalendarAuthViewModelSchema.infer

export const RepeatInputModelSchema = type({
  'frequency?': 'string | null',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'monthDay?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'monthType?': 'string | null',
  'weekdays?': 'string | null',
  '+': 'reject',
})

export type RepeatInputModelSchema = typeof RepeatInputModelSchema.infer

export const CalendarBlockInputModelSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'reason?': 'string | null',
  'repeat?': RepeatInputModelSchema,
  'repeats?': 'boolean | null',
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type CalendarBlockInputModelSchema = typeof CalendarBlockInputModelSchema.infer

export const RepeatViewModelSchema = type({
  'frequency?': 'string | null',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monthDay?': 'string | null',
  'monthType?': 'string | null',
  'weekdays?': 'string | null',
  '+': 'reject',
})

export type RepeatViewModelSchema = typeof RepeatViewModelSchema.infer

export const CalendarBlockViewModelSchema = type({
  'calendarId?': 'string | null',
  'deletedStatus?': 'boolean',
  'deletedTime?': 'string | null',
  'endDate?': 'string | null',
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string | null',
  'locationId?': 'string | null',
  'object?': 'string | null',
  'reason?': 'string | null',
  'repeat?': RepeatViewModelSchema,
  'repeats?': 'boolean',
  'startDate?': 'string | null',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CalendarBlockViewModelSchema = typeof CalendarBlockViewModelSchema.infer

export const CalendarBlockListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(CalendarBlockViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type CalendarBlockListViewModelSchema = typeof CalendarBlockListViewModelSchema.infer

export const CalendarBlockUpdateModelSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'reason?': 'string | null',
  'repeat?': RepeatInputModelSchema,
  'repeats?': 'boolean | null',
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type CalendarBlockUpdateModelSchema = typeof CalendarBlockUpdateModelSchema.infer

export const CalendarHourViewModelSchema = type({
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CalendarHourViewModelSchema = typeof CalendarHourViewModelSchema.infer

export const CalendarHoursViewModelSchema = type({
  'fri?': CalendarHourViewModelSchema,
  'mon?': CalendarHourViewModelSchema,
  'sat?': CalendarHourViewModelSchema,
  'sun?': CalendarHourViewModelSchema,
  'thu?': CalendarHourViewModelSchema,
  'tue?': CalendarHourViewModelSchema,
  'wed?': CalendarHourViewModelSchema,
  '+': 'reject',
})

export type CalendarHoursViewModelSchema = typeof CalendarHoursViewModelSchema.infer

export const CompanyDomainInputModelSchema = type({ 'domain?': 'string | null', '+': 'reject' })

export type CompanyDomainInputModelSchema = typeof CompanyDomainInputModelSchema.infer

export const CompanyDomainViewModelSchema = type({
  'domain?': 'string | null',
  'id?': 'string | null',
  'object?': 'string | null',
  '+': 'reject',
})

export type CompanyDomainViewModelSchema = typeof CompanyDomainViewModelSchema.infer

export const CompanyDomainListViewModelSchema = type({
  'data?': type(type(CompanyDomainViewModelSchema).array()).or('null'),
  'object?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type CompanyDomainListViewModelSchema = typeof CompanyDomainListViewModelSchema.infer

export const CompanyDomainUpdateModelSchema = type({ 'domain?': 'string | null', '+': 'reject' })

export type CompanyDomainUpdateModelSchema = typeof CompanyDomainUpdateModelSchema.infer

export const CompanyInputModelSchema = type({
  'addressLine1?': 'string | null',
  'addressLine2?': 'string | null',
  'bookingWebhookUrl?': 'string | null',
  'city?': 'string | null',
  'country?': 'string | null',
  'customerWebhookUrl?': 'string | null',
  'disableEmailAndSmsNotifications?': 'boolean | null',
  'email?': 'string | null',
  'fax?': 'string | null',
  'name?': 'string | null',
  'notificationFromEmailAddress?': 'string | null',
  'notificationFromName?': 'string | null',
  'phone?': 'string | null',
  'postalCode?': 'string | null',
  'registrationEmail?': 'string | null',
  'reminderWebhookUrl?': 'string | null',
  'resourceWebhookUrl?': 'string | null',
  'state?': 'string | null',
  'timezoneName?': 'string | null',
  'webhookSignatureHash?': 'string | null',
  'website?': 'string | null',
  '+': 'reject',
})

export type CompanyInputModelSchema = typeof CompanyInputModelSchema.infer

export const CompanyUpdateModelSchema = type({
  'addressLine1?': 'string | null',
  'addressLine2?': 'string | null',
  'bookingWebhookUrl?': 'string | null',
  'city?': 'string | null',
  'country?': 'string | null',
  'customerWebhookUrl?': 'string | null',
  'disableEmailAndSmsNotifications?': 'boolean | null',
  'email?': 'string | null',
  'fax?': 'string | null',
  'name?': 'string | null',
  'notificationFromEmailAddress?': 'string | null',
  'notificationFromName?': 'string | null',
  'phone?': 'string | null',
  'postalCode?': 'string | null',
  'registrationEmail?': 'string | null',
  'reminderWebhookUrl?': 'string | null',
  'resourceWebhookUrl?': 'string | null',
  'state?': 'string | null',
  'timezoneName?': 'string | null',
  'webhookSignatureHash?': 'string | null',
  'website?': 'string | null',
  '+': 'reject',
})

export type CompanyUpdateModelSchema = typeof CompanyUpdateModelSchema.infer

export const CompanyViewModelSchema = type({
  'addressLine1?': 'string | null',
  'addressLine2?': 'string | null',
  'bookingWebhookUrl?': 'string | null',
  'city?': 'string | null',
  'clientId?': 'string | null',
  'clientSecret?': 'string | null',
  'country?': 'string | null',
  'customerWebhookUrl?': 'string | null',
  'deletedStatus?': 'boolean',
  'deletedTime?': 'string | null',
  'disableEmailAndSmsNotifications?': 'boolean',
  'email?': 'string | null',
  'fax?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  'notificationFromEmailAddress?': 'string | null',
  'notificationFromName?': 'string | null',
  'object?': 'string | null',
  'phone?': 'string | null',
  'postalCode?': 'string | null',
  'registrationDate?': 'string | null',
  'registrationEmail?': 'string | null',
  'reminderWebhookUrl?': 'string | null',
  'resourceWebhookUrl?': 'string | null',
  'state?': 'string | null',
  'timezoneId?': 'string | null',
  'timezoneName?': 'string | null',
  'webhookSignatureHash?': 'string | null',
  'website?': 'string | null',
  '+': 'reject',
})

export type CompanyViewModelSchema = typeof CompanyViewModelSchema.infer

export const ContactInputModelSchema = type({
  'businessPhone?': 'string | null',
  'businessPhoneExt?': 'string | null',
  'conferenceInfo?': 'string | null',
  'homePhone?': 'string | null',
  'mobilePhone?': 'string | null',
  'preferredPhoneType?': 'string | null',
  'skypeUsername?': 'string | null',
  '+': 'reject',
})

export type ContactInputModelSchema = typeof ContactInputModelSchema.infer

export const ContactUpdateModelSchema = type({
  'businessPhone?': 'string | null',
  'businessPhoneExt?': 'string | null',
  'conferenceInfo?': 'string | null',
  'homePhone?': 'string | null',
  'mobilePhone?': 'string | null',
  'preferredPhoneType?': 'string | null',
  'skypeUsername?': 'string | null',
  '+': 'reject',
})

export type ContactUpdateModelSchema = typeof ContactUpdateModelSchema.infer

export const ContactViewModelSchema = type({
  'businessPhone?': 'string | null',
  'businessPhoneExt?': 'string | null',
  'conferenceInfo?': 'string | null',
  'homePhone?': 'string | null',
  'mobilePhone?': 'string | null',
  'phoneType?': 'string | null',
  'skypeUsername?': 'string | null',
  '+': 'reject',
})

export type ContactViewModelSchema = typeof ContactViewModelSchema.infer

export const ContentResultSchema = type({
  'content?': 'string | null',
  'contentType?': 'string | null',
  'statusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ContentResultSchema = typeof ContentResultSchema.infer

export const CustomFieldInputModelSchema = type({
  'field1?': 'string | null',
  'field10?': 'string | null',
  'field2?': 'string | null',
  'field3?': 'string | null',
  'field4?': 'string | null',
  'field5?': 'string | null',
  'field6?': 'string | null',
  'field7?': 'string | null',
  'field8?': 'string | null',
  'field9?': 'string | null',
  '+': 'reject',
})

export type CustomFieldInputModelSchema = typeof CustomFieldInputModelSchema.infer

export const CustomFieldUpdateModelSchema = type({
  'field1?': 'string | null',
  'field10?': 'string | null',
  'field2?': 'string | null',
  'field3?': 'string | null',
  'field4?': 'string | null',
  'field5?': 'string | null',
  'field6?': 'string | null',
  'field7?': 'string | null',
  'field8?': 'string | null',
  'field9?': 'string | null',
  '+': 'reject',
})

export type CustomFieldUpdateModelSchema = typeof CustomFieldUpdateModelSchema.infer

export const CustomerViewModelSchema = type({
  'address?': AddressViewModelSchema,
  'birthdate?': 'string | null',
  'businessName?': 'string | null',
  'companyName?': 'string | null',
  'contact?': ContactViewModelSchema,
  'createdBy?': 'string | null',
  'createdOn?': 'string | null',
  'customFields?': type(type({ '[string]': CustomFieldViewModelSchema })).or('null'),
  'deletedStatus?': 'boolean',
  'deletedTime?': 'string | null',
  'disabled?': 'boolean | null',
  'email?': 'string | null',
  'emailInfo?': 'boolean | null',
  'emailPromotion?': 'boolean | null',
  'firstname?': 'string | null',
  'gender?': 'string | null',
  'groupId?': 'string | null',
  'id?': 'string | null',
  'inviteEmailSent?': 'string | null',
  'lastVisitDate?': 'string | null',
  'lastname?': 'string | null',
  'latitude?': 'string | null',
  'locationId?': 'string | null',
  'longitude?': 'string | null',
  'modifiedBy?': 'string | null',
  'modifiedOn?': 'string | null',
  'name?': 'string | null',
  'notificationType?': 'string | null',
  'object?': 'string | null',
  'registeredBy?': 'string | null',
  'registrationDate?': 'string | null',
  'resourceId?': 'string | null',
  'stripeCustomerId?': 'string | null',
  'subscriptionId?': 'string | null',
  'verificationDate?': 'string | null',
  'verifiedBy?': 'string | null',
  'welcomeEmailSent?': 'string | null',
  '+': 'reject',
})

export type CustomerViewModelSchema = typeof CustomerViewModelSchema.infer

export const CustomerListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(CustomerViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type CustomerListViewModelSchema = typeof CustomerListViewModelSchema.infer

export const CustomerPrivacyViewModelSchema = type({
  'appointments?': type(type(AppointmentViewModelSchema).array()).or('null'),
  'customer?': CustomerViewModelSchema,
  '+': 'reject',
})

export type CustomerPrivacyViewModelSchema = typeof CustomerPrivacyViewModelSchema.infer

export const EmailTemplateInputModelSchema = type({
  'templateContent?': 'string | null',
  'templateName?': 'string | null',
  '+': 'reject',
})

export type EmailTemplateInputModelSchema = typeof EmailTemplateInputModelSchema.infer

export const EmailTemplateViewModelSchema = type({
  'customized?': 'boolean',
  'description?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  'scope?': 'string | null',
  '+': 'reject',
})

export type EmailTemplateViewModelSchema = typeof EmailTemplateViewModelSchema.infer

export const EmailTemplateListViewModelSchema = type({
  'data?': type(type(EmailTemplateViewModelSchema).array()).or('null'),
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type EmailTemplateListViewModelSchema = typeof EmailTemplateListViewModelSchema.infer

export const GoogleServiceAccountCredsSchema = type({
  'auth_provider_x509_cert_url?': 'string | null',
  'auth_uri?': 'string | null',
  'client_email?': 'string | null',
  'client_id?': 'string | null',
  'client_x509_cert_url?': 'string | null',
  'private_key?': 'string | null',
  'private_key_id?': 'string | null',
  'project_id?': 'string | null',
  'token_uri?': 'string | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type GoogleServiceAccountCredsSchema = typeof GoogleServiceAccountCredsSchema.infer

export const OnlineSettingsInputModelSchema = type({
  'bookAheadUnit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookAheadValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookInAdvance?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookingTimerMins?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'customerBookingsPerDay?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'enableWorldTimezones?': 'boolean | null',
  '+': 'reject',
})

export type OnlineSettingsInputModelSchema = typeof OnlineSettingsInputModelSchema.infer

export const LocationInputModelSchema = type({
  'address?': AddressInputModelSchema,
  'adminEmail?': type('string | null').describe('Field is required.'),
  'adminName?': type('string | null').describe(
    'This field is no longer required and has been deprecated.',
  ),
  'appointmentReminders?': AppointmentRemindersInputModelSchema,
  'businessHours?': BusinessHoursInputModelSchema,
  'defaults?': BusinessDefaultsInputModelSchema,
  'email?': 'string | null',
  'fax?': 'string | null',
  'friendlyId?': type('string | null').describe(
    "Use the friendlyId as an alternative to the assigned locationId\r\nChoose something easy and meaningful. Must be unique within your company.\r\nFriendlyId's are limited to maximum of 64 characters.",
  ),
  'name?': 'string | null',
  'phone?': type('string | null').describe(
    'GroupSize Limits the number of people that can come\r\nalong on a single appointment',
  ),
  'regionId?': 'string | null',
  'settings?': OnlineSettingsInputModelSchema,
  'timezoneName?': type('string | null').describe(
    'Field is required. It is in Iana format. e.g. America/New_York. Use moment.js in your client for ease of timezone detection and selection',
  ),
  'website?': 'string | null',
  '+': 'reject',
})

export type LocationInputModelSchema = typeof LocationInputModelSchema.infer

export const OnlineSettingsViewModelSchema = type({
  'availabilityForm?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookAheadUnit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookAheadValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookInAdvance?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookWithAccount?': 'boolean',
  'bookingConfirmationMessage?': 'string | null',
  'bookingMessage?': 'string | null',
  'bookingPolicy?': 'string | null',
  'bookingTimerMins?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'businessId?': 'string | null',
  'companyId?': 'string | null',
  'customerBookingsPerDay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'customerVerification?': 'boolean',
  'defaultService?': 'boolean | null',
  'defaultToCustomerTimezone?': 'boolean',
  'disableAuthorization?': 'boolean | null',
  'enableWorldTimezones?': 'boolean | null',
  'enabled?': 'boolean',
  'familyMembersEnabled?': 'boolean',
  'firstAvailable?': 'boolean | null',
  'formFlow?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hideBreadCrumbNav?': 'boolean',
  'hideContinueBooking?': 'boolean | null',
  'hideLocationNav?': 'boolean | null',
  'hideNavBar?': 'boolean | null',
  'hideServiceGroupsNav?': 'boolean | null',
  'hideServicesNav?': 'boolean | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lateCancelAction?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lateCancelHours?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lateRescheduleAction?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lateRescheduleHours?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'liveMode?': 'boolean | null',
  'locationId?': 'string | null',
  'object?': 'string | null',
  'resourceAnyLabel?': 'string | null',
  'resourceLabel?': 'string | null',
  'resourceSelection?': 'boolean',
  'returnToAvailability?': 'boolean',
  'returnToService?': 'boolean',
  'serviceLabel?': 'string | null',
  'showBusinessLogo?': 'boolean',
  'showOnSchedLogo?': 'boolean',
  'showServiceGroups?': 'boolean',
  '+': 'reject',
})

export type OnlineSettingsViewModelSchema = typeof OnlineSettingsViewModelSchema.infer

export const TravelViewModelSchema = type({
  'distance?': 'string | null',
  'proximity?': 'string | null',
  'startAddress?': 'string | null',
  'startLat?': 'string | null',
  'startLon?': 'string | null',
  'units?': 'string | null',
  '+': 'reject',
})

export type TravelViewModelSchema = typeof TravelViewModelSchema.infer

export const LocationViewModelSchema = type({
  'address?': AddressViewModelSchema,
  'adminEmail?': 'string | null',
  'adminName?': 'string | null',
  'appointmentReminders?': AppointmentReminderViewModelSchema,
  'businessHolidays?': type(type(BusinessHolidayViewModelSchema).array()).or('null'),
  'businessHours?': BusinessHoursViewModelSchema,
  'companyId?': 'string | null',
  'companyName?': 'string | null',
  'defaults?': BusinessDefaultsViewModelSchema,
  'email?': 'string | null',
  'fax?': 'string | null',
  'friendlyId?': 'string | null',
  'id?': 'string | null',
  'imageUrl?': 'string | null',
  'latitude?': 'number',
  'logo?': 'string | null',
  'longitude?': 'number',
  'name?': 'string | null',
  'object?': 'string | null',
  'phone?': 'string | null',
  'primaryBusiness?': 'boolean',
  'primaryCalendarId?': 'string | null',
  'regionId?': 'string | null',
  'services?': type(type(BusinessServiceViewModelSchema).array()).or('null'),
  'settings?': OnlineSettingsViewModelSchema,
  'timezoneIana?': 'string | null',
  'timezoneId?': 'string | null',
  'timezoneOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'travel?': TravelViewModelSchema,
  'website?': 'string | null',
  '+': 'reject',
})

export type LocationViewModelSchema = typeof LocationViewModelSchema.infer

export const LocationListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(LocationViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type LocationListViewModelSchema = typeof LocationListViewModelSchema.infer

export const OnlineSettingsUpdateModelSchema = type({
  'bookAheadUnit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookAheadValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookInAdvance?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookingTimerMins?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'customerBookingsPerDay?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'enableWorldTimezones?': 'boolean | null',
  '+': 'reject',
})

export type OnlineSettingsUpdateModelSchema = typeof OnlineSettingsUpdateModelSchema.infer

export const LocationUpdateModelSchema = type({
  'address?': AddressUpdateModelSchema,
  'adminEmail?': 'string | null',
  'adminName?': 'string | null',
  'appointmentReminders?': AppointmentRemindersInputModelSchema,
  'businessHours?': BusinessHoursUpdateModelSchema,
  'defaults?': BusinessDefaultsUpdateModelSchema,
  'email?': 'string | null',
  'fax?': 'string | null',
  'friendlyId?': 'string | null',
  'name?': 'string | null',
  'phone?': 'string | null',
  'regionId?': 'string | null',
  'settings?': OnlineSettingsUpdateModelSchema,
  'timezoneName?': 'string | null',
  'website?': 'string | null',
  '+': 'reject',
})

export type LocationUpdateModelSchema = typeof LocationUpdateModelSchema.infer

export const LocationsInputModelSchema = type({
  'locations?': type(type(LocationInputModelSchema).array()).or('null'),
  '+': 'reject',
})

export type LocationsInputModelSchema = typeof LocationsInputModelSchema.infer

export const MasterEmailTemplateSettingsViewModelSchema = type({
  'centerEmailContent?': 'boolean',
  'centerEmailContentPanel?': 'boolean',
  'centerEmailFooter?': 'boolean',
  'contentBackgroundColor?': 'string | null',
  'contentColor?': 'string | null',
  'contentLinkColor?': 'string | null',
  'emailBackgroundColor?': 'string | null',
  'emailColor?': 'string | null',
  'emailLinkColor?': 'string | null',
  'footerFontSize?': 'string | null',
  'footerLogoHeight?': 'string | null',
  'footerLogoPadding?': 'string | null',
  'footerPanelEmailContact?': 'boolean',
  'footerPanelPhoneContact?': 'boolean',
  'footerPanelWebsiteContact?': 'boolean',
  'headerLogoHeight?': 'string | null',
  'headerLogoPadding?': 'string | null',
  'panelBackgroundColor?': 'string | null',
  'panelColor?': 'string | null',
  'panelLinkColor?': 'string | null',
  'privacyPolicyLink?': 'string | null',
  'showContentPanel?': 'boolean',
  'showFooterLogo?': 'boolean',
  'showFooterPanel?': 'boolean',
  'showHeaderLogo?': 'boolean',
  'showHeaderPanel?': 'boolean',
  'version?': 'string | null',
  '+': 'reject',
})

export type MasterEmailTemplateSettingsViewModelSchema =
  typeof MasterEmailTemplateSettingsViewModelSchema.infer

export const MasterTemplateSettingsInputModelSchema = type({
  'centerEmailContent?': 'boolean | null',
  'centerEmailContentPanel?': 'boolean | null',
  'centerEmailFooter?': 'boolean | null',
  'contentBackgroundColor?': 'string | null',
  'contentColor?': 'string | null',
  'contentLinkColor?': 'string | null',
  'emailBackgroundColor?': 'string | null',
  'emailColor?': 'string | null',
  'emailLinkColor?': 'string | null',
  'footerFontSize?': 'string | null',
  'footerLogoHeight?': 'string | null',
  'footerLogoPadding?': 'string | null',
  'footerPanelEmailContact?': 'boolean | null',
  'footerPanelPhoneContact?': 'boolean | null',
  'footerPanelWebsiteContact?': 'boolean | null',
  'headerLogoHeight?': 'string | null',
  'headerLogoPadding?': 'string | null',
  'panelBackgroundColor?': 'string | null',
  'panelColor?': 'string | null',
  'panelLinkColor?': 'string | null',
  'privacyPolicyLink?': 'string | null',
  'showContentPanel?': 'boolean | null',
  'showFooterLogo?': 'boolean | null',
  'showFooterPanel?': 'boolean | null',
  'showHeaderLogo?': 'boolean | null',
  'showHeaderPanel?': 'boolean | null',
  '+': 'reject',
})

export type MasterTemplateSettingsInputModelSchema =
  typeof MasterTemplateSettingsInputModelSchema.infer

export const PhoneViewModelSchema = type({
  'businessPhone?': 'string | null',
  'businessPhoneExt?': 'string | null',
  'homePhone?': 'string | null',
  'mobilePhone?': 'string | null',
  'phoneType?': 'string | null',
  '+': 'reject',
})

export type PhoneViewModelSchema = typeof PhoneViewModelSchema.infer

export const RegionInputModelSchema = type({ 'name?': 'string | null', '+': 'reject' })

export type RegionInputModelSchema = typeof RegionInputModelSchema.infer

export const RegionViewModelSchema = type({
  'id?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  '+': 'reject',
})

export type RegionViewModelSchema = typeof RegionViewModelSchema.infer

export const RegionListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(RegionViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type RegionListViewModelSchema = typeof RegionListViewModelSchema.infer

export const RegionUpdateModelSchema = type({ 'name?': 'string | null', '+': 'reject' })

export type RegionUpdateModelSchema = typeof RegionUpdateModelSchema.infer

export const RepeatUpdateModelSchema = type({
  'frequency?': 'string | null',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'monthDay?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'monthType?': 'string | null',
  'weekdays?': 'string | null',
  '+': 'reject',
})

export type RepeatUpdateModelSchema = typeof RepeatUpdateModelSchema.infer

export const ResourceAllocationInputModelSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'reason?': 'string | null',
  'repeat?': RepeatInputModelSchema,
  'repeats?': 'boolean | null',
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ResourceAllocationInputModelSchema = typeof ResourceAllocationInputModelSchema.infer

export const ResourceAllocationViewModelSchema = type({
  'businessId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deletedStatus?': 'boolean',
  'deletedTime?': 'string | null',
  'endDate?': 'string | null',
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'object?': 'string | null',
  'reason?': 'string | null',
  'repeat?': RepeatViewModelSchema,
  'repeats?': 'boolean',
  'resourceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startDate?': 'string | null',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ResourceAllocationViewModelSchema = typeof ResourceAllocationViewModelSchema.infer

export const ResourceAllocationListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ResourceAllocationViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ResourceAllocationListViewModelSchema =
  typeof ResourceAllocationListViewModelSchema.infer

export const ResourceAllocationUpdateModelSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'reason?': 'string | null',
  'repeat?': RepeatInputModelSchema,
  'repeats?': 'boolean | null',
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ResourceAllocationUpdateModelSchema = typeof ResourceAllocationUpdateModelSchema.infer

export const ResourceAvailabilityViewModelSchema = type({
  'businessId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ignoreBusinessHours?': 'boolean',
  'resourceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'resourceName?': 'string | null',
  'resourceTzo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'weekdays?': AvailabilityViewModel2Schema,
  '+': 'reject',
})

export type ResourceAvailabilityViewModelSchema = typeof ResourceAvailabilityViewModelSchema.infer

export const ResourceBlockInputModelSchema = type({
  'allDay?': 'boolean | null',
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'reason?': 'string | null',
  'repeat?': RepeatInputModelSchema,
  'repeats?': 'boolean | null',
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ResourceBlockInputModelSchema = typeof ResourceBlockInputModelSchema.infer

export const ResourceBlockViewModelSchema = type({
  'businessId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deletedStatus?': 'boolean',
  'deletedTime?': 'string | null',
  'endDate?': 'string | null',
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'object?': 'string | null',
  'reason?': 'string | null',
  'repeat?': RepeatViewModelSchema,
  'repeats?': 'boolean',
  'resourceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startDate?': 'string | null',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ResourceBlockViewModelSchema = typeof ResourceBlockViewModelSchema.infer

export const ResourceBlockListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ResourceBlockViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ResourceBlockListViewModelSchema = typeof ResourceBlockListViewModelSchema.infer

export const ResourceBlockUpdateModelSchema = type({
  'allDay?': 'boolean | null',
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'reason?': 'string | null',
  'repeat?': RepeatInputModelSchema,
  'repeats?': 'boolean | null',
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ResourceBlockUpdateModelSchema = typeof ResourceBlockUpdateModelSchema.infer

export const ResourceOptionsUpdateModelSchema = type({
  'bioLink?': 'string | null',
  'bookingNotification?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'calendarAvailability?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar'),
  'displayColor?': 'string | null',
  'effectiveDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'gender?': 'string | null',
  'googleCalendarId?': 'string | null',
  'hourly?': 'number | null',
  'ignoreBusinessHours?': 'boolean | null',
  'notificationType?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('0 = None, 1=Online Bookings 2=All Bookings.'),
  'outlookCalendarId?': 'string | null',
  'sortKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ResourceOptionsUpdateModelSchema = typeof ResourceOptionsUpdateModelSchema.infer

export const ResourceBulkUpdateModelSchema = type({
  'address?': AddressUpdateModelSchema,
  'availability?': AvailabilityInputModelSchema,
  'contact?': ContactUpdateModelSchema,
  'customFields?': CustomFieldUpdateModelSchema,
  'description?': 'string | null',
  'email?': 'string | null',
  'groupId?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  'options?': ResourceOptionsUpdateModelSchema,
  'recurringAvailability?': 'boolean | null',
  'serviceIds?': 'string[] | null',
  'timezoneId?': 'string | null',
  '+': 'reject',
})

export type ResourceBulkUpdateModelSchema = typeof ResourceBulkUpdateModelSchema.infer

export const ResourceGroupInputModelSchema = type({
  'description?': 'string | null',
  'email?': 'string | null',
  'locationId?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type ResourceGroupInputModelSchema = typeof ResourceGroupInputModelSchema.infer

export const ResourceGroupViewModelSchema = type({
  'bookingNotification?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deletedStatus?': 'boolean',
  'deletedTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': 'string | null',
  'email?': 'string | null',
  'id?': 'string | null',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  '+': 'reject',
})

export type ResourceGroupViewModelSchema = typeof ResourceGroupViewModelSchema.infer

export const ResourceGroupListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ResourceGroupViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ResourceGroupListViewModelSchema = typeof ResourceGroupListViewModelSchema.infer

export const ResourceGroupUpdateModelSchema = type({
  'description?': 'string | null',
  'email?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type ResourceGroupUpdateModelSchema = typeof ResourceGroupUpdateModelSchema.infer

export const ResourceHourViewModelSchema = type({
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ResourceHourViewModelSchema = typeof ResourceHourViewModelSchema.infer

export const ResourceHoursViewModelSchema = type({
  'fri?': ResourceHourViewModelSchema,
  'mon?': ResourceHourViewModelSchema,
  'sat?': ResourceHourViewModelSchema,
  'sun?': ResourceHourViewModelSchema,
  'thu?': ResourceHourViewModelSchema,
  'tue?': ResourceHourViewModelSchema,
  'wed?': ResourceHourViewModelSchema,
  '+': 'reject',
})

export type ResourceHoursViewModelSchema = typeof ResourceHoursViewModelSchema.infer

export const ResourceImageInputModelSchema = type({
  'imageFileData?': 'string | null',
  'imageFileName?': 'string | null',
  '+': 'reject',
})

export type ResourceImageInputModelSchema = typeof ResourceImageInputModelSchema.infer

export const ResourceOptionsInputModelSchema = type({
  'bioLink?': 'string | null',
  'bookingNotification?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'calendarAvailability?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar'),
  'displayColor?': 'string | null',
  'effectiveDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'gender?': 'string | null',
  'googleCalendarId?': 'string | null',
  'hourly?': 'number | null',
  'ignoreBusinessHours?': 'boolean | null',
  'notificationType?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('0 = None, 1=Online Bookings 2=All Bookings.'),
  'outlookCalendarId?': 'string | null',
  'sortKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
}).describe('Options for the new resource')

export type ResourceOptionsInputModelSchema = typeof ResourceOptionsInputModelSchema.infer

export const ResourceInputModelSchema = type({
  'address?': AddressInputModelSchema,
  'availability?': AvailabilityInputModelSchema,
  'contact?': ContactInputModelSchema,
  'customFields?': CustomFieldInputModelSchema,
  'description?': 'string | null',
  'email?': 'string | null',
  'groupId?': 'string | null',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'options?': ResourceOptionsInputModelSchema,
  'recurringAvailability?': 'boolean | null',
  'serviceIds?': 'string[] | null',
  'timezoneId?': 'string | null',
  '+': 'reject',
})

export type ResourceInputModelSchema = typeof ResourceInputModelSchema.infer

export const ResourceServiceViewModelSchema = type({
  'object?': 'string | null',
  'serviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceName?': 'string | null',
  '+': 'reject',
})

export type ResourceServiceViewModelSchema = typeof ResourceServiceViewModelSchema.infer

export const ResourceViewModelSchema = type({
  'address?': AddressViewModelSchema,
  'availability?': ResourceHoursViewModelSchema,
  'bioLink?': 'string | null',
  'bookingNotification?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'calendarAvailability?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'contact?': ContactViewModelSchema,
  'customFields?': CustomFieldInputModelSchema,
  'deletedStatus?': 'boolean',
  'deletedTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': 'string | null',
  'effectiveDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': 'string | null',
  'gender?': 'string | null',
  'googleCalendarAuthUrl?': 'string | null',
  'googleCalendarAuthorized?': 'boolean',
  'googleCalendarId?': 'string | null',
  'groupId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'hourly?': 'number | null',
  'id?': 'string | null',
  'ignoreBusinessHours?': 'boolean',
  'imageUrl?': 'string | null',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'notificationType?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'object?': 'string | null',
  'options?': ResourceOptionsInputModelSchema,
  'outlookCalendarAuthUrl?': 'string | null',
  'outlookCalendarAuthorized?': 'boolean',
  'outlookCalendarId?': 'string | null',
  'phone?': PhoneViewModelSchema,
  'recurringAvailability?': 'boolean | null',
  'services?': type(type(ResourceServiceViewModelSchema).array()).or('null'),
  'skypeName?': 'string | null',
  'sortKey?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timezoneIana?': 'string | null',
  'timezoneId?': 'string | null',
  'timezoneOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ResourceViewModelSchema = typeof ResourceViewModelSchema.infer

export const ResourceListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ResourceViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ResourceListViewModelSchema = typeof ResourceListViewModelSchema.infer

export const ResourceUpdateModelSchema = type({
  'address?': AddressUpdateModelSchema,
  'availability?': AvailabilityInputModelSchema,
  'contact?': ContactUpdateModelSchema,
  'customFields?': CustomFieldUpdateModelSchema,
  'description?': 'string | null',
  'email?': 'string | null',
  'groupId?': 'string | null',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'options?': ResourceOptionsUpdateModelSchema,
  'recurringAvailability?': 'boolean | null',
  'serviceIds?': 'string[] | null',
  'timezoneId?': 'string | null',
  '+': 'reject',
})

export type ResourceUpdateModelSchema = typeof ResourceUpdateModelSchema.infer

export const ResourcesInputModelSchema = type({
  'resources?': type(type(ResourceInputModelSchema).array()).or('null'),
  '+': 'reject',
})

export type ResourcesInputModelSchema = typeof ResourcesInputModelSchema.infer

export const ResourcesUpdateModelSchema = type({
  'resources?': type(type(ResourceBulkUpdateModelSchema).array()).or('null'),
  '+': 'reject',
})

export type ResourcesUpdateModelSchema = typeof ResourcesUpdateModelSchema.infer

export const ScheduleInputModelSchema = type({
  'availability?': AvailabilityInputModelSchema,
  'bookingsPerSlot?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'resourceGroupId?': 'string | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type ScheduleInputModelSchema = typeof ScheduleInputModelSchema.infer

export const ScheduleViewModelSchema = type({
  'availability?': CalendarHoursViewModelSchema,
  'bookingsPerSlot?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deletedStatus?': 'boolean',
  'deletedTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'string | null',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  'primary?': 'boolean',
  'resourceGroupId?': 'string | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type ScheduleViewModelSchema = typeof ScheduleViewModelSchema.infer

export const ScheduleListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ScheduleViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ScheduleListViewModelSchema = typeof ScheduleListViewModelSchema.infer

export const ScheduleUpdateModelSchema = type({
  'availability?': AvailabilityInputModelSchema,
  'bookingsPerSlot?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'resourceGroupId?': 'string | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type ScheduleUpdateModelSchema = typeof ScheduleUpdateModelSchema.infer

export const ServiceAllocationInputModelSchema = type({
  'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'locationId?': 'string | null',
  'reason?': 'string | null',
  'repeat?': RepeatInputModelSchema,
  'repeats?': 'boolean | null',
  'resourceId?': 'string | null',
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceAllocationInputModelSchema = typeof ServiceAllocationInputModelSchema.infer

export const ServiceAllocationViewModelSchema = type({
  'bookingCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deletedStatus?': 'boolean',
  'deletedTime?': 'string | null',
  'endDate?': 'string | null',
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string | null',
  'locationId?': 'string | null',
  'object?': 'string | null',
  'reason?': 'string | null',
  'repeat?': RepeatViewModelSchema,
  'repeats?': 'boolean',
  'resourceAddress?': AddressViewModelSchema,
  'resourceDescription?': 'string | null',
  'resourceId?': 'string | null',
  'resourceImageUrl?': 'string | null',
  'resourceName?': 'string | null',
  'resourcePhone?': PhoneViewModelSchema,
  'serviceDescription?': 'string | null',
  'serviceDuration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceId?': 'string | null',
  'serviceImageUrl?': 'string | null',
  'serviceName?': 'string | null',
  'startDate?': 'string | null',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timezoneName?': 'string | null',
  'timezoneOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceAllocationViewModelSchema = typeof ServiceAllocationViewModelSchema.infer

export const ServiceAllocationListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ServiceAllocationViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ServiceAllocationListViewModelSchema = typeof ServiceAllocationListViewModelSchema.infer

export const ServiceAllocationUpdateModelSchema = type({
  'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'locationId?': 'string | null',
  'reason?': 'string | null',
  'repeat?': RepeatInputModelSchema,
  'repeats?': 'boolean | null',
  'resourceId?': 'string | null',
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceAllocationUpdateModelSchema = typeof ServiceAllocationUpdateModelSchema.infer

export const ServiceAllocationsInputModelSchema = type({
  'serviceAllocations?': type(type(ServiceAllocationInputModelSchema).array()).or('null'),
  '+': 'reject',
})

export type ServiceAllocationsInputModelSchema = typeof ServiceAllocationsInputModelSchema.infer

export const ServiceAvailabilityViewModelSchema = type({
  'ignoreBusinessHours?': 'boolean',
  'serviceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceName?': 'string | null',
  'weekdays?': AvailabilityViewModel2Schema,
  '+': 'reject',
})

export type ServiceAvailabilityViewModelSchema = typeof ServiceAvailabilityViewModelSchema.infer

export const ServiceBlockInputModelSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'locationId?': 'string | null',
  'reason?': 'string | null',
  'repeat?': RepeatInputModelSchema,
  'repeats?': 'boolean',
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceBlockInputModelSchema = typeof ServiceBlockInputModelSchema.infer

export const ServiceBlockViewModelSchema = type({
  'deletedStatus?': 'boolean',
  'deletedTime?': 'string | null',
  'endDate?': 'string | null',
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'string | null',
  'locationId?': 'string | null',
  'object?': 'string | null',
  'reason?': 'string | null',
  'repeat?': RepeatViewModelSchema,
  'repeats?': 'boolean',
  'serviceId?': 'string | null',
  'startDate?': 'string | null',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ServiceBlockViewModelSchema = typeof ServiceBlockViewModelSchema.infer

export const ServiceBlockListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ServiceBlockViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ServiceBlockListViewModelSchema = typeof ServiceBlockListViewModelSchema.infer

export const ServiceBlockUpdateModelSchema = type({
  'endDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'reason?': 'string | null',
  'repeat?': RepeatUpdateModelSchema,
  'repeats?': 'boolean | null',
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceBlockUpdateModelSchema = typeof ServiceBlockUpdateModelSchema.infer

export const ServiceCalendarInputModelSchema = type({
  'calendarId?': 'string | null',
  'locationId?': 'string | null',
  'serviceId?': 'string | null',
  '+': 'reject',
})

export type ServiceCalendarInputModelSchema = typeof ServiceCalendarInputModelSchema.infer

export const ServiceCalendarViewModelSchema = type({
  'calendarId?': 'string | null',
  'calendarName?': 'string | null',
  'id?': 'string | null',
  'locationId?': 'string | null',
  'serviceId?': 'string | null',
  'serviceName?': 'string | null',
  '+': 'reject',
})

export type ServiceCalendarViewModelSchema = typeof ServiceCalendarViewModelSchema.infer

export const ServiceFeesInputModelSchema = type({
  'cancellationFeeAmount?': 'number',
  'cancellationFeeTaxable?': 'boolean',
  'feeAmount?': 'number',
  'feeTaxable?': 'boolean',
  'nonRefundable?': 'boolean',
  '+': 'reject',
})

export type ServiceFeesInputModelSchema = typeof ServiceFeesInputModelSchema.infer

export const ServiceFeesUpdateModelSchema = type({
  'cancellationFeeAmount?': 'number | null',
  'cancellationFeeTaxable?': 'boolean | null',
  'feeAmount?': 'number | null',
  'feeTaxable?': 'boolean | null',
  'nonRefundable?': 'boolean | null',
  '+': 'reject',
})

export type ServiceFeesUpdateModelSchema = typeof ServiceFeesUpdateModelSchema.infer

export const ServiceGroupInputModelSchema = type({
  'description?': 'string | null',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceGroupInputModelSchema = typeof ServiceGroupInputModelSchema.infer

export const ServiceGroupViewModelSchema = type({
  'companyId?': 'string | null',
  'description?': 'string | null',
  'id?': 'string | null',
  'imageUrl?': 'string | null',
  'isDeleted?': 'boolean',
  'locationId?': 'string | null',
  'name?': 'string | null',
  'object?': 'string | null',
  'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ServiceGroupViewModelSchema = typeof ServiceGroupViewModelSchema.infer

export const ServiceGroupListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ServiceGroupViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ServiceGroupListViewModelSchema = typeof ServiceGroupListViewModelSchema.infer

export const ServiceHourViewModelSchema = type({
  'endTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'startTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ServiceHourViewModelSchema = typeof ServiceHourViewModelSchema.infer

export const ServiceHoursViewModelSchema = type({
  'fri?': ServiceHourViewModelSchema,
  'mon?': ServiceHourViewModelSchema,
  'sat?': ServiceHourViewModelSchema,
  'sun?': ServiceHourViewModelSchema,
  'thu?': ServiceHourViewModelSchema,
  'tue?': ServiceHourViewModelSchema,
  'wed?': ServiceHourViewModelSchema,
  '+': 'reject',
})

export type ServiceHoursViewModelSchema = typeof ServiceHoursViewModelSchema.infer

export const ServiceImageInputModelSchema = type({
  'imageFileData?': 'string | null',
  'imageFileName?': 'string | null',
  '+': 'reject',
})

export type ServiceImageInputModelSchema = typeof ServiceImageInputModelSchema.infer

export const ServiceOptionsInputModelSchema = type({
  'consumerPadding?': 'boolean | null',
  'defaultService?': 'boolean | null',
  'durationInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'durationMax?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'durationMin?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'durationSelect?': 'boolean | null',
  'padding?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceOptionsInputModelSchema = typeof ServiceOptionsInputModelSchema.infer

export const ServiceSettingsInputModelSchema = type({
  'bookAheadUnit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookAheadValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookInAdvance?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceSettingsInputModelSchema = typeof ServiceSettingsInputModelSchema.infer

export const ServiceInputModelSchema = type({
  'availability?': AvailabilityInputModelSchema,
  'bookingInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'customFields?': CustomFieldInputModelSchema,
  'description?': 'string | null',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'fees?': ServiceFeesInputModelSchema,
  'locationId?': 'string | null',
  'maxCapacity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxGroupSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mediaPageUrl?': 'string | null',
  'name?': 'string | null',
  'options?': ServiceOptionsInputModelSchema,
  'public?': 'boolean',
  'serviceGroupId?': 'string | null',
  'settings?': ServiceSettingsInputModelSchema,
  'type?': 'string | null',
  '+': 'reject',
})

export type ServiceInputModelSchema = typeof ServiceInputModelSchema.infer

export const ServiceViewModelSchema = type({
  'availability?': ServiceHoursViewModelSchema,
  'bookAheadUnit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookAheadValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookInAdvance?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookingInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'calendarId?': 'string | null',
  'calendarResourceGroupId?': 'string | null',
  'cancellationFeeAmount?': 'number',
  'cancellationFeeTaxable?': 'boolean',
  'companyId?': 'string | null',
  'consumerPadding?': 'boolean',
  'customFields?': CustomFieldInputModelSchema,
  'dailyBookingLimitCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'dailyBookingLimitMinutes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'defaultService?': 'boolean',
  'description?': 'string | null',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'durationInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'durationMax?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'durationMin?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'durationSelect?': 'boolean',
  'feeAmount?': 'number',
  'feeTaxable?': 'boolean',
  'id?': 'string | null',
  'imageUrl?': 'string | null',
  'locationId?': 'string | null',
  'maxBookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxCapacity?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxGroupSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maxResourceBookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mediaPageUrl?': 'string | null',
  'name?': 'string | null',
  'nonRefundable?': 'boolean',
  'object?': 'string | null',
  'padding?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'roundRobin?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'serviceGroupId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'serviceGroupName?': 'string | null',
  'showOnline?': 'boolean',
  'type?': 'string | null',
  '+': 'reject',
})

export type ServiceViewModelSchema = typeof ServiceViewModelSchema.infer

export const ServiceListViewModelSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'data?': type(type(ServiceViewModelSchema).array()).or('null'),
  'hasMore?': 'boolean',
  'object?': 'string | null',
  'total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
})

export type ServiceListViewModelSchema = typeof ServiceListViewModelSchema.infer

export const ServiceOptionsUpdateModelSchema = type({
  'consumerPadding?': 'boolean | null',
  'defaultService?': 'boolean | null',
  'durationInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'durationMax?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'durationMin?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'durationSelect?': 'boolean | null',
  'padding?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceOptionsUpdateModelSchema = typeof ServiceOptionsUpdateModelSchema.infer

export const ServiceSettingsUpdateModelSchema = type({
  'bookAheadUnit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookAheadValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookInAdvance?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ServiceSettingsUpdateModelSchema = typeof ServiceSettingsUpdateModelSchema.infer

export const ServiceUpdateModelSchema = type({
  'availability?': AvailabilityInputModelSchema,
  'bookingInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookingLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'customFields?': CustomFieldUpdateModelSchema,
  'description?': 'string | null',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'fees?': ServiceFeesUpdateModelSchema,
  'locationId?': 'string | null',
  'maxCapacity?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'maxGroupSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mediaPageUrl?': 'string | null',
  'name?': 'string | null',
  'options?': ServiceOptionsUpdateModelSchema,
  'public?': 'boolean | null',
  'serviceGroupId?': 'string | null',
  'settings?': ServiceSettingsUpdateModelSchema,
  'type?': 'string | null',
  '+': 'reject',
})

export type ServiceUpdateModelSchema = typeof ServiceUpdateModelSchema.infer

export const SystemTimezoneViewModelSchema = type({
  'baseUtcOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'daylightName?': 'string | null',
  'displayName?': 'string | null',
  'standardName?': 'string | null',
  'supportsDaylightSavingTime?': 'boolean',
  'timezoneIana?': 'string | null',
  'timezoneId?': 'string | null',
  '+': 'reject',
})

export type SystemTimezoneViewModelSchema = typeof SystemTimezoneViewModelSchema.infer

export const TimezonesViewModelSchema = type({
  'name?': 'string | null',
  'region?': 'string | null',
  'timezoneIanna?': 'string | null',
  'tzOffset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type TimezonesViewModelSchema = typeof TimezonesViewModelSchema.infer

export const TimezoneViewModelSchema = type({
  'object?': 'string | null',
  'regions?': 'string[] | null',
  'timezones?': type(type(TimezonesViewModelSchema).array()).or('null'),
  '+': 'reject',
})

export type TimezoneViewModelSchema = typeof TimezoneViewModelSchema.infer
