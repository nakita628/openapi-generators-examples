import * as z from 'zod'

export const AddressInputModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
})

export type AddressInputModelSchema = z.infer<typeof AddressInputModelSchema>

export const AddressUpdateModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
})

export type AddressUpdateModelSchema = z.infer<typeof AddressUpdateModelSchema>

export const AddressViewModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
})

export type AddressViewModelSchema = z.infer<typeof AddressViewModelSchema>

export const AppointmentAuditViewModelSchema = z.strictObject({
  appointmentId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  modificationType: z.string().nullable().exactOptional(),
  modifiedBy: z.string().nullable().exactOptional(),
  modifiedOn: z.string().nullable().exactOptional(),
  notesAfter: z.string().nullable().exactOptional(),
  notesBefore: z.string().nullable().exactOptional(),
  statusAfter: z.string().nullable().exactOptional(),
  statusBefore: z.string().nullable().exactOptional(),
})

export type AppointmentAuditViewModelSchema = z.infer<typeof AppointmentAuditViewModelSchema>

export const AppointmentCustomerViewModelSchema = z.strictObject({
  appointmentId: z.string().nullable().exactOptional(),
  customerId: z.string().nullable().exactOptional(),
})

export type AppointmentCustomerViewModelSchema = z.infer<typeof AppointmentCustomerViewModelSchema>

export const CustomFieldViewModelSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type CustomFieldViewModelSchema = z.infer<typeof CustomFieldViewModelSchema>

export const AppointmentResourceViewModelSchema = z.strictObject({
  appointmentId: z.string().nullable().exactOptional(),
  resourceEmail: z.string().nullable().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceImageUrl: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
})

export type AppointmentResourceViewModelSchema = z.infer<typeof AppointmentResourceViewModelSchema>

export const AppointmentViewModelSchema = z.strictObject({
  auditTrail: z.array(AppointmentAuditViewModelSchema).nullable().exactOptional(),
  bookedBy: z.string().nullable().exactOptional(),
  businessName: z.string().nullable().exactOptional(),
  calendarId: z.string().nullable().exactOptional(),
  confirmationNumber: z.string().nullable().exactOptional(),
  confirmed: z.boolean().exactOptional(),
  createDate: z.string().nullable().exactOptional(),
  customFields: z.record(z.string(), CustomFieldViewModelSchema).nullable().exactOptional(),
  customerId: z.string().nullable().exactOptional(),
  customerMessage: z.string().nullable().exactOptional(),
  customers: z.array(AppointmentCustomerViewModelSchema).nullable().exactOptional(),
  date: z.string().nullable().exactOptional(),
  dateInternational: z.string().nullable().exactOptional(),
  downloadIcsUrl: z.string().nullable().exactOptional(),
  duration: z.int32().exactOptional(),
  email: z.string().nullable().exactOptional(),
  emailConfirmationSent: z.string().nullable().exactOptional(),
  emailReminderSent: z.string().nullable().exactOptional(),
  endDateTime: z.string().nullable().exactOptional(),
  firstname: z.string().nullable().exactOptional(),
  groupSize: z.int32().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  ipAddress: z.string().nullable().exactOptional(),
  lastModifiedBy: z.string().nullable().exactOptional(),
  lastModifiedOn: z.string().nullable().exactOptional(),
  lastname: z.string().nullable().exactOptional(),
  latitude: z.string().nullable().exactOptional(),
  location: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  longitude: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notes: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  onlineBooking: z.boolean().nullable().exactOptional(),
  paymentStatus: z.int32().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  phoneExt: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
  rescheduledId: z.string().nullable().exactOptional(),
  resourceEmail: z.string().nullable().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  resourceGroupName: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceImageUrl: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  resources: z.array(AppointmentResourceViewModelSchema).nullable().exactOptional(),
  serviceAllocationId: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  serviceImageUrl: z.string().nullable().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
  smsConfirmationSent: z.string().nullable().exactOptional(),
  smsReminderSent: z.string().nullable().exactOptional(),
  startDateTime: z.string().nullable().exactOptional(),
  status: z.string().nullable().exactOptional(),
  stripeChargeId: z.string().nullable().exactOptional(),
  stripeRefundId: z.string().nullable().exactOptional(),
  time: z.int32().exactOptional(),
  timezone: z.int32().nullable().exactOptional(),
  timezoneIana: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type AppointmentViewModelSchema = z.infer<typeof AppointmentViewModelSchema>

export const AppointmentListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(AppointmentViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type AppointmentListViewModelSchema = z.infer<typeof AppointmentListViewModelSchema>

export const AppointmentReminderViewModelSchema = z.strictObject({
  emailFirstReminder: z.int32().exactOptional(),
  emailFirstReminderInterval: z.int32().exactOptional(),
  emailSecondReminder: z.int32().exactOptional(),
  emailSecondReminderInterval: z.int32().exactOptional(),
  smsFirstReminder: z.int32().exactOptional(),
  smsFirstReminderInterval: z.int32().exactOptional(),
  smsSecondReminder: z.int32().exactOptional(),
  smsSecondReminderInterval: z.int32().exactOptional(),
})

export type AppointmentReminderViewModelSchema = z.infer<typeof AppointmentReminderViewModelSchema>

export const AppointmentRemindersInputModelSchema = z.strictObject({
  emailFirstReminder: z.int32().nullable().exactOptional(),
  emailFirstReminderInterval: z.int32().exactOptional(),
  emailSecondReminder: z.int32().nullable().exactOptional(),
  emailSecondReminderInterval: z.int32().exactOptional(),
  smsFirstReminder: z.int32().nullable().exactOptional(),
  smsFirstReminderInterval: z.int32().exactOptional(),
  smsSecondReminder: z.int32().nullable().exactOptional(),
  smsSecondReminderInterval: z.int32().exactOptional(),
})

export type AppointmentRemindersInputModelSchema = z.infer<
  typeof AppointmentRemindersInputModelSchema
>

export const AuthorizedCompanyViewModelSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type AuthorizedCompanyViewModelSchema = z.infer<typeof AuthorizedCompanyViewModelSchema>

export const AuthorizedCompanyListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(AuthorizedCompanyViewModelSchema).nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type AuthorizedCompanyListViewModelSchema = z.infer<
  typeof AuthorizedCompanyListViewModelSchema
>

export const WeekDayInputModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type WeekDayInputModelSchema = z.infer<typeof WeekDayInputModelSchema>

export const AvailabilityInputModelSchema = z.strictObject({
  fri: WeekDayInputModelSchema.exactOptional(),
  mon: WeekDayInputModelSchema.exactOptional(),
  sat: WeekDayInputModelSchema.exactOptional(),
  sun: WeekDayInputModelSchema.exactOptional(),
  thu: WeekDayInputModelSchema.exactOptional(),
  tue: WeekDayInputModelSchema.exactOptional(),
  wed: WeekDayInputModelSchema.exactOptional(),
})

export type AvailabilityInputModelSchema = z.infer<typeof AvailabilityInputModelSchema>

export const WeekDayViewModel2Schema = z.strictObject({
  displayEndTime: z.string().nullable().exactOptional(),
  displayStartTime: z.string().nullable().exactOptional(),
  endTime: z.int32().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type WeekDayViewModel2Schema = z.infer<typeof WeekDayViewModel2Schema>

export const AvailabilityViewModel2Schema = z.strictObject({
  fri: WeekDayViewModel2Schema.exactOptional(),
  mon: WeekDayViewModel2Schema.exactOptional(),
  sat: WeekDayViewModel2Schema.exactOptional(),
  sun: WeekDayViewModel2Schema.exactOptional(),
  thu: WeekDayViewModel2Schema.exactOptional(),
  tue: WeekDayViewModel2Schema.exactOptional(),
  wed: WeekDayViewModel2Schema.exactOptional(),
})

export type AvailabilityViewModel2Schema = z.infer<typeof AvailabilityViewModel2Schema>

export const BusinessDefaultsInputModelSchema = z.strictObject({
  autoUpdateCustomer: z.boolean().nullable().exactOptional(),
  businessNotification: z.boolean().nullable().exactOptional(),
  customerCity: z.boolean().nullable().exactOptional(),
  customerState: z.boolean().nullable().exactOptional(),
  emailInfo: z.boolean().nullable().exactOptional(),
  enableUtcTimezone: z.boolean().nullable().exactOptional(),
})

export type BusinessDefaultsInputModelSchema = z.infer<typeof BusinessDefaultsInputModelSchema>

export const BusinessDefaultsUpdateModelSchema = z.strictObject({
  autoUpdateCustomer: z.boolean().nullable().exactOptional(),
  businessNotification: z.boolean().nullable().exactOptional(),
  customerCity: z.boolean().nullable().exactOptional(),
  customerState: z.boolean().nullable().exactOptional(),
  emailInfo: z.boolean().nullable().exactOptional(),
  enableUtcTimezone: z.boolean().nullable().exactOptional(),
})

export type BusinessDefaultsUpdateModelSchema = z.infer<typeof BusinessDefaultsUpdateModelSchema>

export const BusinessDefaultsViewModelSchema = z.strictObject({
  autoUpdateCustomer: z.boolean().nullable().exactOptional(),
  businessNotification: z.boolean().nullable().exactOptional(),
  customerCity: z.boolean().nullable().exactOptional(),
  customerState: z.boolean().nullable().exactOptional(),
  emailInfo: z.boolean().nullable().exactOptional(),
  enableUtcTimezone: z.boolean().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type BusinessDefaultsViewModelSchema = z.infer<typeof BusinessDefaultsViewModelSchema>

export const BusinessHolidayViewModelSchema = z.strictObject({
  businessClosed: z.boolean().exactOptional(),
  holidayName: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  publicHolidayId: z.int32().exactOptional(),
})

export type BusinessHolidayViewModelSchema = z.infer<typeof BusinessHolidayViewModelSchema>

export const BusinessHourInputModelSchema = z.strictObject({
  endTime: z
    .int32()
    .meta({
      description:
        'endTime is entered in military format. e.g. 1800 = 6pm end, 2400 = midnight end of day.\r\nFor 24 hours enter startTime = 0 and endTime = 2400',
    })
    .exactOptional(),
  is24Hours: z
    .boolean()
    .meta({
      description:
        'If true then available for 24 hours. startTime must be zero and endTime must be 2400.',
    })
    .exactOptional(),
  isOpen: z
    .boolean()
    .meta({
      description:
        'If false, then not available entire day, starTime and endTime must both be zero. If true, then available between startTime and endTime.',
    })
    .exactOptional(),
  startTime: z
    .int32()
    .meta({
      description:
        'startTime is entered in military format. e.g. 0 = midnight start, 900 = 9am start',
    })
    .exactOptional(),
})

export type BusinessHourInputModelSchema = z.infer<typeof BusinessHourInputModelSchema>

export const BusinessHourViewModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  is24Hours: z.boolean().exactOptional(),
  isOpen: z.boolean().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type BusinessHourViewModelSchema = z.infer<typeof BusinessHourViewModelSchema>

export const BusinessHoursInputModelSchema = z.strictObject({
  fri: BusinessHourInputModelSchema.exactOptional(),
  mon: BusinessHourInputModelSchema.exactOptional(),
  sat: BusinessHourInputModelSchema.exactOptional(),
  sun: BusinessHourInputModelSchema.exactOptional(),
  thu: BusinessHourInputModelSchema.exactOptional(),
  tue: BusinessHourInputModelSchema.exactOptional(),
  wed: BusinessHourInputModelSchema.exactOptional(),
})

export type BusinessHoursInputModelSchema = z.infer<typeof BusinessHoursInputModelSchema>

export const BusinessHoursUpdateModelSchema = z.strictObject({
  fri: BusinessHourInputModelSchema.exactOptional(),
  mon: BusinessHourInputModelSchema.exactOptional(),
  sat: BusinessHourInputModelSchema.exactOptional(),
  sun: BusinessHourInputModelSchema.exactOptional(),
  thu: BusinessHourInputModelSchema.exactOptional(),
  tue: BusinessHourInputModelSchema.exactOptional(),
  wed: BusinessHourInputModelSchema.exactOptional(),
})

export type BusinessHoursUpdateModelSchema = z.infer<typeof BusinessHoursUpdateModelSchema>

export const BusinessHoursViewModelSchema = z.strictObject({
  fri: BusinessHourViewModelSchema.exactOptional(),
  mon: BusinessHourViewModelSchema.exactOptional(),
  sat: BusinessHourViewModelSchema.exactOptional(),
  sun: BusinessHourViewModelSchema.exactOptional(),
  thu: BusinessHourViewModelSchema.exactOptional(),
  tue: BusinessHourViewModelSchema.exactOptional(),
  wed: BusinessHourViewModelSchema.exactOptional(),
})

export type BusinessHoursViewModelSchema = z.infer<typeof BusinessHoursViewModelSchema>

export const BusinessPermissionViewModelSchema = z.strictObject({
  access: z.string().nullable().exactOptional(),
  function: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  role: z.string().nullable().exactOptional(),
})

export type BusinessPermissionViewModelSchema = z.infer<typeof BusinessPermissionViewModelSchema>

export const BusinessPermissionListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(BusinessPermissionViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type BusinessPermissionListViewModelSchema = z.infer<
  typeof BusinessPermissionListViewModelSchema
>

export const BusinessServiceViewModelSchema = z.strictObject({
  id: z.int32().exactOptional(),
  object: z.string().nullable().exactOptional(),
  serviceId: z.int32().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
})

export type BusinessServiceViewModelSchema = z.infer<typeof BusinessServiceViewModelSchema>

export const BusinessServiceListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(BusinessServiceViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type BusinessServiceListViewModelSchema = z.infer<typeof BusinessServiceListViewModelSchema>

export const BusinessUserInputModelSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  role: z.string().nullable().exactOptional(),
  sendRegistrationInvite: z.boolean().exactOptional(),
})

export type BusinessUserInputModelSchema = z.infer<typeof BusinessUserInputModelSchema>

export const BusinessUserPermissionViewModelSchema = z.strictObject({
  access: z.string().nullable().exactOptional(),
  function: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type BusinessUserPermissionViewModelSchema = z.infer<
  typeof BusinessUserPermissionViewModelSchema
>

export const BusinessUserViewModelSchema = z.strictObject({
  accountId: z.uuid().nullable().exactOptional(),
  businessName: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  identityAccount: z.boolean().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  permissions: z.array(BusinessUserPermissionViewModelSchema).nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  role: z.string().nullable().exactOptional(),
})

export type BusinessUserViewModelSchema = z.infer<typeof BusinessUserViewModelSchema>

export const BusinessUserListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(BusinessUserViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type BusinessUserListViewModelSchema = z.infer<typeof BusinessUserListViewModelSchema>

export const BusinessUserUpdateModelSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  role: z.string().nullable().exactOptional(),
  sendRegistrationInvite: z.boolean().exactOptional(),
})

export type BusinessUserUpdateModelSchema = z.infer<typeof BusinessUserUpdateModelSchema>

export const CalendarAuthViewModelSchema = z.strictObject({
  calendarAuthUrl: z.string().nullable().exactOptional(),
  calendarId: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type CalendarAuthViewModelSchema = z.infer<typeof CalendarAuthViewModelSchema>

export const RepeatInputModelSchema = z.strictObject({
  frequency: z.string().nullable().exactOptional(),
  interval: z.int32().nullable().exactOptional(),
  monthDay: z.int32().nullable().exactOptional(),
  monthType: z.string().nullable().exactOptional(),
  weekdays: z.string().nullable().exactOptional(),
})

export type RepeatInputModelSchema = z.infer<typeof RepeatInputModelSchema>

export const CalendarBlockInputModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type CalendarBlockInputModelSchema = z.infer<typeof CalendarBlockInputModelSchema>

export const RepeatViewModelSchema = z.strictObject({
  frequency: z.string().nullable().exactOptional(),
  interval: z.int32().exactOptional(),
  monthDay: z.string().nullable().exactOptional(),
  monthType: z.string().nullable().exactOptional(),
  weekdays: z.string().nullable().exactOptional(),
})

export type RepeatViewModelSchema = z.infer<typeof RepeatViewModelSchema>

export const CalendarBlockViewModelSchema = z.strictObject({
  calendarId: z.string().nullable().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  endDate: z.string().nullable().exactOptional(),
  endTime: z.int32().exactOptional(),
  id: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatViewModelSchema.exactOptional(),
  repeats: z.boolean().exactOptional(),
  startDate: z.string().nullable().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type CalendarBlockViewModelSchema = z.infer<typeof CalendarBlockViewModelSchema>

export const CalendarBlockListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(CalendarBlockViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type CalendarBlockListViewModelSchema = z.infer<typeof CalendarBlockListViewModelSchema>

export const CalendarBlockUpdateModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type CalendarBlockUpdateModelSchema = z.infer<typeof CalendarBlockUpdateModelSchema>

export const CalendarHourViewModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type CalendarHourViewModelSchema = z.infer<typeof CalendarHourViewModelSchema>

export const CalendarHoursViewModelSchema = z.strictObject({
  fri: CalendarHourViewModelSchema.exactOptional(),
  mon: CalendarHourViewModelSchema.exactOptional(),
  sat: CalendarHourViewModelSchema.exactOptional(),
  sun: CalendarHourViewModelSchema.exactOptional(),
  thu: CalendarHourViewModelSchema.exactOptional(),
  tue: CalendarHourViewModelSchema.exactOptional(),
  wed: CalendarHourViewModelSchema.exactOptional(),
})

export type CalendarHoursViewModelSchema = z.infer<typeof CalendarHoursViewModelSchema>

export const CompanyDomainInputModelSchema = z.strictObject({
  domain: z.string().nullable().exactOptional(),
})

export type CompanyDomainInputModelSchema = z.infer<typeof CompanyDomainInputModelSchema>

export const CompanyDomainViewModelSchema = z.strictObject({
  domain: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type CompanyDomainViewModelSchema = z.infer<typeof CompanyDomainViewModelSchema>

export const CompanyDomainListViewModelSchema = z.strictObject({
  data: z.array(CompanyDomainViewModelSchema).nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type CompanyDomainListViewModelSchema = z.infer<typeof CompanyDomainListViewModelSchema>

export const CompanyDomainUpdateModelSchema = z.strictObject({
  domain: z.string().nullable().exactOptional(),
})

export type CompanyDomainUpdateModelSchema = z.infer<typeof CompanyDomainUpdateModelSchema>

export const CompanyInputModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  bookingWebhookUrl: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  customerWebhookUrl: z.string().nullable().exactOptional(),
  disableEmailAndSmsNotifications: z.boolean().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationFromEmailAddress: z.string().nullable().exactOptional(),
  notificationFromName: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  registrationEmail: z.string().nullable().exactOptional(),
  reminderWebhookUrl: z.string().nullable().exactOptional(),
  resourceWebhookUrl: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  webhookSignatureHash: z.string().nullable().exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type CompanyInputModelSchema = z.infer<typeof CompanyInputModelSchema>

export const CompanyUpdateModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  bookingWebhookUrl: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  customerWebhookUrl: z.string().nullable().exactOptional(),
  disableEmailAndSmsNotifications: z.boolean().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationFromEmailAddress: z.string().nullable().exactOptional(),
  notificationFromName: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  registrationEmail: z.string().nullable().exactOptional(),
  reminderWebhookUrl: z.string().nullable().exactOptional(),
  resourceWebhookUrl: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  webhookSignatureHash: z.string().nullable().exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type CompanyUpdateModelSchema = z.infer<typeof CompanyUpdateModelSchema>

export const CompanyViewModelSchema = z.strictObject({
  addressLine1: z.string().nullable().exactOptional(),
  addressLine2: z.string().nullable().exactOptional(),
  bookingWebhookUrl: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  clientId: z.string().nullable().exactOptional(),
  clientSecret: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  customerWebhookUrl: z.string().nullable().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  disableEmailAndSmsNotifications: z.boolean().exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationFromEmailAddress: z.string().nullable().exactOptional(),
  notificationFromName: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  postalCode: z.string().nullable().exactOptional(),
  registrationDate: z.string().nullable().exactOptional(),
  registrationEmail: z.string().nullable().exactOptional(),
  reminderWebhookUrl: z.string().nullable().exactOptional(),
  resourceWebhookUrl: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  webhookSignatureHash: z.string().nullable().exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type CompanyViewModelSchema = z.infer<typeof CompanyViewModelSchema>

export const ContactInputModelSchema = z.strictObject({
  businessPhone: z.string().nullable().exactOptional(),
  businessPhoneExt: z.string().nullable().exactOptional(),
  conferenceInfo: z.string().nullable().exactOptional(),
  homePhone: z.string().nullable().exactOptional(),
  mobilePhone: z.string().nullable().exactOptional(),
  preferredPhoneType: z.string().nullable().exactOptional(),
  skypeUsername: z.string().nullable().exactOptional(),
})

export type ContactInputModelSchema = z.infer<typeof ContactInputModelSchema>

export const ContactUpdateModelSchema = z.strictObject({
  businessPhone: z.string().nullable().exactOptional(),
  businessPhoneExt: z.string().nullable().exactOptional(),
  conferenceInfo: z.string().nullable().exactOptional(),
  homePhone: z.string().nullable().exactOptional(),
  mobilePhone: z.string().nullable().exactOptional(),
  preferredPhoneType: z.string().nullable().exactOptional(),
  skypeUsername: z.string().nullable().exactOptional(),
})

export type ContactUpdateModelSchema = z.infer<typeof ContactUpdateModelSchema>

export const ContactViewModelSchema = z.strictObject({
  businessPhone: z.string().nullable().exactOptional(),
  businessPhoneExt: z.string().nullable().exactOptional(),
  conferenceInfo: z.string().nullable().exactOptional(),
  homePhone: z.string().nullable().exactOptional(),
  mobilePhone: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
  skypeUsername: z.string().nullable().exactOptional(),
})

export type ContactViewModelSchema = z.infer<typeof ContactViewModelSchema>

export const ContentResultSchema = z.strictObject({
  content: z.string().nullable().exactOptional(),
  contentType: z.string().nullable().exactOptional(),
  statusCode: z.int32().nullable().exactOptional(),
})

export type ContentResultSchema = z.infer<typeof ContentResultSchema>

export const CustomFieldInputModelSchema = z.strictObject({
  field1: z.string().nullable().exactOptional(),
  field10: z.string().nullable().exactOptional(),
  field2: z.string().nullable().exactOptional(),
  field3: z.string().nullable().exactOptional(),
  field4: z.string().nullable().exactOptional(),
  field5: z.string().nullable().exactOptional(),
  field6: z.string().nullable().exactOptional(),
  field7: z.string().nullable().exactOptional(),
  field8: z.string().nullable().exactOptional(),
  field9: z.string().nullable().exactOptional(),
})

export type CustomFieldInputModelSchema = z.infer<typeof CustomFieldInputModelSchema>

export const CustomFieldUpdateModelSchema = z.strictObject({
  field1: z.string().nullable().exactOptional(),
  field10: z.string().nullable().exactOptional(),
  field2: z.string().nullable().exactOptional(),
  field3: z.string().nullable().exactOptional(),
  field4: z.string().nullable().exactOptional(),
  field5: z.string().nullable().exactOptional(),
  field6: z.string().nullable().exactOptional(),
  field7: z.string().nullable().exactOptional(),
  field8: z.string().nullable().exactOptional(),
  field9: z.string().nullable().exactOptional(),
})

export type CustomFieldUpdateModelSchema = z.infer<typeof CustomFieldUpdateModelSchema>

export const CustomerViewModelSchema = z.strictObject({
  address: AddressViewModelSchema.exactOptional(),
  birthdate: z.string().nullable().exactOptional(),
  businessName: z.string().nullable().exactOptional(),
  companyName: z.string().nullable().exactOptional(),
  contact: ContactViewModelSchema.exactOptional(),
  createdBy: z.string().nullable().exactOptional(),
  createdOn: z.string().nullable().exactOptional(),
  customFields: z.record(z.string(), CustomFieldViewModelSchema).nullable().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  disabled: z.boolean().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  emailInfo: z.boolean().nullable().exactOptional(),
  emailPromotion: z.boolean().nullable().exactOptional(),
  firstname: z.string().nullable().exactOptional(),
  gender: z.string().nullable().exactOptional(),
  groupId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  inviteEmailSent: z.string().nullable().exactOptional(),
  lastVisitDate: z.string().nullable().exactOptional(),
  lastname: z.string().nullable().exactOptional(),
  latitude: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  longitude: z.string().nullable().exactOptional(),
  modifiedBy: z.string().nullable().exactOptional(),
  modifiedOn: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationType: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  registeredBy: z.string().nullable().exactOptional(),
  registrationDate: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  stripeCustomerId: z.string().nullable().exactOptional(),
  subscriptionId: z.string().nullable().exactOptional(),
  verificationDate: z.string().nullable().exactOptional(),
  verifiedBy: z.string().nullable().exactOptional(),
  welcomeEmailSent: z.string().nullable().exactOptional(),
})

export type CustomerViewModelSchema = z.infer<typeof CustomerViewModelSchema>

export const CustomerListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(CustomerViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type CustomerListViewModelSchema = z.infer<typeof CustomerListViewModelSchema>

export const CustomerPrivacyViewModelSchema = z.strictObject({
  appointments: z.array(AppointmentViewModelSchema).nullable().exactOptional(),
  customer: CustomerViewModelSchema.exactOptional(),
})

export type CustomerPrivacyViewModelSchema = z.infer<typeof CustomerPrivacyViewModelSchema>

export const EmailTemplateInputModelSchema = z.strictObject({
  templateContent: z.string().nullable().exactOptional(),
  templateName: z.string().nullable().exactOptional(),
})

export type EmailTemplateInputModelSchema = z.infer<typeof EmailTemplateInputModelSchema>

export const EmailTemplateViewModelSchema = z.strictObject({
  customized: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  scope: z.string().nullable().exactOptional(),
})

export type EmailTemplateViewModelSchema = z.infer<typeof EmailTemplateViewModelSchema>

export const EmailTemplateListViewModelSchema = z.strictObject({
  data: z.array(EmailTemplateViewModelSchema).nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type EmailTemplateListViewModelSchema = z.infer<typeof EmailTemplateListViewModelSchema>

export const GoogleServiceAccountCredsSchema = z.strictObject({
  auth_provider_x509_cert_url: z.string().nullable().exactOptional(),
  auth_uri: z.string().nullable().exactOptional(),
  client_email: z.string().nullable().exactOptional(),
  client_id: z.string().nullable().exactOptional(),
  client_x509_cert_url: z.string().nullable().exactOptional(),
  private_key: z.string().nullable().exactOptional(),
  private_key_id: z.string().nullable().exactOptional(),
  project_id: z.string().nullable().exactOptional(),
  token_uri: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type GoogleServiceAccountCredsSchema = z.infer<typeof GoogleServiceAccountCredsSchema>

export const OnlineSettingsInputModelSchema = z.strictObject({
  bookAheadUnit: z.int32().nullable().exactOptional(),
  bookAheadValue: z.int32().nullable().exactOptional(),
  bookInAdvance: z.int32().nullable().exactOptional(),
  bookingTimerMins: z.int32().nullable().exactOptional(),
  customerBookingsPerDay: z.int32().nullable().exactOptional(),
  enableWorldTimezones: z.boolean().nullable().exactOptional(),
})

export type OnlineSettingsInputModelSchema = z.infer<typeof OnlineSettingsInputModelSchema>

export const LocationInputModelSchema = z.strictObject({
  address: AddressInputModelSchema.exactOptional(),
  adminEmail: z.string().nullable().meta({ description: 'Field is required.' }).exactOptional(),
  adminName: z
    .string()
    .nullable()
    .meta({ description: 'This field is no longer required and has been deprecated.' })
    .exactOptional(),
  appointmentReminders: AppointmentRemindersInputModelSchema.exactOptional(),
  businessHours: BusinessHoursInputModelSchema.exactOptional(),
  defaults: BusinessDefaultsInputModelSchema.exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  friendlyId: z
    .string()
    .nullable()
    .meta({
      description:
        "Use the friendlyId as an alternative to the assigned locationId\r\nChoose something easy and meaningful. Must be unique within your company.\r\nFriendlyId's are limited to maximum of 64 characters.",
    })
    .exactOptional(),
  name: z.string().nullable().exactOptional(),
  phone: z
    .string()
    .nullable()
    .meta({
      description:
        'GroupSize Limits the number of people that can come\r\nalong on a single appointment',
    })
    .exactOptional(),
  regionId: z.string().nullable().exactOptional(),
  settings: OnlineSettingsInputModelSchema.exactOptional(),
  timezoneName: z
    .string()
    .nullable()
    .meta({
      description:
        'Field is required. It is in Iana format. e.g. America/New_York. Use moment.js in your client for ease of timezone detection and selection',
    })
    .exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type LocationInputModelSchema = z.infer<typeof LocationInputModelSchema>

export const OnlineSettingsViewModelSchema = z.strictObject({
  availabilityForm: z.int32().exactOptional(),
  bookAheadUnit: z.int32().exactOptional(),
  bookAheadValue: z.int32().exactOptional(),
  bookInAdvance: z.int32().exactOptional(),
  bookWithAccount: z.boolean().exactOptional(),
  bookingConfirmationMessage: z.string().nullable().exactOptional(),
  bookingMessage: z.string().nullable().exactOptional(),
  bookingPolicy: z.string().nullable().exactOptional(),
  bookingTimerMins: z.int32().exactOptional(),
  businessId: z.string().nullable().exactOptional(),
  companyId: z.string().nullable().exactOptional(),
  customerBookingsPerDay: z.int32().exactOptional(),
  customerVerification: z.boolean().exactOptional(),
  defaultService: z.boolean().nullable().exactOptional(),
  defaultToCustomerTimezone: z.boolean().exactOptional(),
  disableAuthorization: z.boolean().nullable().exactOptional(),
  enableWorldTimezones: z.boolean().nullable().exactOptional(),
  enabled: z.boolean().exactOptional(),
  familyMembersEnabled: z.boolean().exactOptional(),
  firstAvailable: z.boolean().nullable().exactOptional(),
  formFlow: z.int32().exactOptional(),
  hideBreadCrumbNav: z.boolean().exactOptional(),
  hideContinueBooking: z.boolean().nullable().exactOptional(),
  hideLocationNav: z.boolean().nullable().exactOptional(),
  hideNavBar: z.boolean().nullable().exactOptional(),
  hideServiceGroupsNav: z.boolean().nullable().exactOptional(),
  hideServicesNav: z.boolean().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  lateCancelAction: z.int32().exactOptional(),
  lateCancelHours: z.int32().exactOptional(),
  lateRescheduleAction: z.int32().exactOptional(),
  lateRescheduleHours: z.int32().exactOptional(),
  liveMode: z.boolean().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  resourceAnyLabel: z.string().nullable().exactOptional(),
  resourceLabel: z.string().nullable().exactOptional(),
  resourceSelection: z.boolean().exactOptional(),
  returnToAvailability: z.boolean().exactOptional(),
  returnToService: z.boolean().exactOptional(),
  serviceLabel: z.string().nullable().exactOptional(),
  showBusinessLogo: z.boolean().exactOptional(),
  showOnSchedLogo: z.boolean().exactOptional(),
  showServiceGroups: z.boolean().exactOptional(),
})

export type OnlineSettingsViewModelSchema = z.infer<typeof OnlineSettingsViewModelSchema>

export const TravelViewModelSchema = z.strictObject({
  distance: z.string().nullable().exactOptional(),
  proximity: z.string().nullable().exactOptional(),
  startAddress: z.string().nullable().exactOptional(),
  startLat: z.string().nullable().exactOptional(),
  startLon: z.string().nullable().exactOptional(),
  units: z.string().nullable().exactOptional(),
})

export type TravelViewModelSchema = z.infer<typeof TravelViewModelSchema>

export const LocationViewModelSchema = z.strictObject({
  address: AddressViewModelSchema.exactOptional(),
  adminEmail: z.string().nullable().exactOptional(),
  adminName: z.string().nullable().exactOptional(),
  appointmentReminders: AppointmentReminderViewModelSchema.exactOptional(),
  businessHolidays: z.array(BusinessHolidayViewModelSchema).nullable().exactOptional(),
  businessHours: BusinessHoursViewModelSchema.exactOptional(),
  companyId: z.string().nullable().exactOptional(),
  companyName: z.string().nullable().exactOptional(),
  defaults: BusinessDefaultsViewModelSchema.exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  friendlyId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  latitude: z.number().exactOptional(),
  logo: z.string().nullable().exactOptional(),
  longitude: z.number().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  primaryBusiness: z.boolean().exactOptional(),
  primaryCalendarId: z.string().nullable().exactOptional(),
  regionId: z.string().nullable().exactOptional(),
  services: z.array(BusinessServiceViewModelSchema).nullable().exactOptional(),
  settings: OnlineSettingsViewModelSchema.exactOptional(),
  timezoneIana: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
  timezoneOffset: z.int32().nullable().exactOptional(),
  travel: TravelViewModelSchema.exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type LocationViewModelSchema = z.infer<typeof LocationViewModelSchema>

export const LocationListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(LocationViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type LocationListViewModelSchema = z.infer<typeof LocationListViewModelSchema>

export const OnlineSettingsUpdateModelSchema = z.strictObject({
  bookAheadUnit: z.int32().nullable().exactOptional(),
  bookAheadValue: z.int32().nullable().exactOptional(),
  bookInAdvance: z.int32().nullable().exactOptional(),
  bookingTimerMins: z.int32().nullable().exactOptional(),
  customerBookingsPerDay: z.int32().nullable().exactOptional(),
  enableWorldTimezones: z.boolean().nullable().exactOptional(),
})

export type OnlineSettingsUpdateModelSchema = z.infer<typeof OnlineSettingsUpdateModelSchema>

export const LocationUpdateModelSchema = z.strictObject({
  address: AddressUpdateModelSchema.exactOptional(),
  adminEmail: z.string().nullable().exactOptional(),
  adminName: z.string().nullable().exactOptional(),
  appointmentReminders: AppointmentRemindersInputModelSchema.exactOptional(),
  businessHours: BusinessHoursUpdateModelSchema.exactOptional(),
  defaults: BusinessDefaultsUpdateModelSchema.exactOptional(),
  email: z.string().nullable().exactOptional(),
  fax: z.string().nullable().exactOptional(),
  friendlyId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  regionId: z.string().nullable().exactOptional(),
  settings: OnlineSettingsUpdateModelSchema.exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  website: z.string().nullable().exactOptional(),
})

export type LocationUpdateModelSchema = z.infer<typeof LocationUpdateModelSchema>

export const LocationsInputModelSchema = z.strictObject({
  locations: z.array(LocationInputModelSchema).nullable().exactOptional(),
})

export type LocationsInputModelSchema = z.infer<typeof LocationsInputModelSchema>

export const MasterEmailTemplateSettingsViewModelSchema = z.strictObject({
  centerEmailContent: z.boolean().exactOptional(),
  centerEmailContentPanel: z.boolean().exactOptional(),
  centerEmailFooter: z.boolean().exactOptional(),
  contentBackgroundColor: z.string().nullable().exactOptional(),
  contentColor: z.string().nullable().exactOptional(),
  contentLinkColor: z.string().nullable().exactOptional(),
  emailBackgroundColor: z.string().nullable().exactOptional(),
  emailColor: z.string().nullable().exactOptional(),
  emailLinkColor: z.string().nullable().exactOptional(),
  footerFontSize: z.string().nullable().exactOptional(),
  footerLogoHeight: z.string().nullable().exactOptional(),
  footerLogoPadding: z.string().nullable().exactOptional(),
  footerPanelEmailContact: z.boolean().exactOptional(),
  footerPanelPhoneContact: z.boolean().exactOptional(),
  footerPanelWebsiteContact: z.boolean().exactOptional(),
  headerLogoHeight: z.string().nullable().exactOptional(),
  headerLogoPadding: z.string().nullable().exactOptional(),
  panelBackgroundColor: z.string().nullable().exactOptional(),
  panelColor: z.string().nullable().exactOptional(),
  panelLinkColor: z.string().nullable().exactOptional(),
  privacyPolicyLink: z.string().nullable().exactOptional(),
  showContentPanel: z.boolean().exactOptional(),
  showFooterLogo: z.boolean().exactOptional(),
  showFooterPanel: z.boolean().exactOptional(),
  showHeaderLogo: z.boolean().exactOptional(),
  showHeaderPanel: z.boolean().exactOptional(),
  version: z.string().nullable().exactOptional(),
})

export type MasterEmailTemplateSettingsViewModelSchema = z.infer<
  typeof MasterEmailTemplateSettingsViewModelSchema
>

export const MasterTemplateSettingsInputModelSchema = z.strictObject({
  centerEmailContent: z.boolean().nullable().exactOptional(),
  centerEmailContentPanel: z.boolean().nullable().exactOptional(),
  centerEmailFooter: z.boolean().nullable().exactOptional(),
  contentBackgroundColor: z.string().nullable().exactOptional(),
  contentColor: z.string().nullable().exactOptional(),
  contentLinkColor: z.string().nullable().exactOptional(),
  emailBackgroundColor: z.string().nullable().exactOptional(),
  emailColor: z.string().nullable().exactOptional(),
  emailLinkColor: z.string().nullable().exactOptional(),
  footerFontSize: z.string().nullable().exactOptional(),
  footerLogoHeight: z.string().nullable().exactOptional(),
  footerLogoPadding: z.string().nullable().exactOptional(),
  footerPanelEmailContact: z.boolean().nullable().exactOptional(),
  footerPanelPhoneContact: z.boolean().nullable().exactOptional(),
  footerPanelWebsiteContact: z.boolean().nullable().exactOptional(),
  headerLogoHeight: z.string().nullable().exactOptional(),
  headerLogoPadding: z.string().nullable().exactOptional(),
  panelBackgroundColor: z.string().nullable().exactOptional(),
  panelColor: z.string().nullable().exactOptional(),
  panelLinkColor: z.string().nullable().exactOptional(),
  privacyPolicyLink: z.string().nullable().exactOptional(),
  showContentPanel: z.boolean().nullable().exactOptional(),
  showFooterLogo: z.boolean().nullable().exactOptional(),
  showFooterPanel: z.boolean().nullable().exactOptional(),
  showHeaderLogo: z.boolean().nullable().exactOptional(),
  showHeaderPanel: z.boolean().nullable().exactOptional(),
})

export type MasterTemplateSettingsInputModelSchema = z.infer<
  typeof MasterTemplateSettingsInputModelSchema
>

export const PhoneViewModelSchema = z.strictObject({
  businessPhone: z.string().nullable().exactOptional(),
  businessPhoneExt: z.string().nullable().exactOptional(),
  homePhone: z.string().nullable().exactOptional(),
  mobilePhone: z.string().nullable().exactOptional(),
  phoneType: z.string().nullable().exactOptional(),
})

export type PhoneViewModelSchema = z.infer<typeof PhoneViewModelSchema>

export const RegionInputModelSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
})

export type RegionInputModelSchema = z.infer<typeof RegionInputModelSchema>

export const RegionViewModelSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type RegionViewModelSchema = z.infer<typeof RegionViewModelSchema>

export const RegionListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(RegionViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type RegionListViewModelSchema = z.infer<typeof RegionListViewModelSchema>

export const RegionUpdateModelSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
})

export type RegionUpdateModelSchema = z.infer<typeof RegionUpdateModelSchema>

export const RepeatUpdateModelSchema = z.strictObject({
  frequency: z.string().nullable().exactOptional(),
  interval: z.int32().nullable().exactOptional(),
  monthDay: z.int32().nullable().exactOptional(),
  monthType: z.string().nullable().exactOptional(),
  weekdays: z.string().nullable().exactOptional(),
})

export type RepeatUpdateModelSchema = z.infer<typeof RepeatUpdateModelSchema>

export const ResourceAllocationInputModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ResourceAllocationInputModelSchema = z.infer<typeof ResourceAllocationInputModelSchema>

export const ResourceAllocationViewModelSchema = z.strictObject({
  businessId: z.int32().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  endDate: z.string().nullable().exactOptional(),
  endTime: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  object: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatViewModelSchema.exactOptional(),
  repeats: z.boolean().exactOptional(),
  resourceId: z.int32().exactOptional(),
  startDate: z.string().nullable().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type ResourceAllocationViewModelSchema = z.infer<typeof ResourceAllocationViewModelSchema>

export const ResourceAllocationListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ResourceAllocationViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ResourceAllocationListViewModelSchema = z.infer<
  typeof ResourceAllocationListViewModelSchema
>

export const ResourceAllocationUpdateModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ResourceAllocationUpdateModelSchema = z.infer<
  typeof ResourceAllocationUpdateModelSchema
>

export const ResourceAvailabilityViewModelSchema = z.strictObject({
  businessId: z.int32().exactOptional(),
  ignoreBusinessHours: z.boolean().exactOptional(),
  resourceId: z.int32().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  resourceTzo: z.int32().exactOptional(),
  weekdays: AvailabilityViewModel2Schema.exactOptional(),
})

export type ResourceAvailabilityViewModelSchema = z.infer<
  typeof ResourceAvailabilityViewModelSchema
>

export const ResourceBlockInputModelSchema = z.strictObject({
  allDay: z.boolean().nullable().exactOptional(),
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ResourceBlockInputModelSchema = z.infer<typeof ResourceBlockInputModelSchema>

export const ResourceBlockViewModelSchema = z.strictObject({
  businessId: z.int32().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  endDate: z.string().nullable().exactOptional(),
  endTime: z.int32().exactOptional(),
  id: z.int32().exactOptional(),
  object: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatViewModelSchema.exactOptional(),
  repeats: z.boolean().exactOptional(),
  resourceId: z.int32().exactOptional(),
  startDate: z.string().nullable().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type ResourceBlockViewModelSchema = z.infer<typeof ResourceBlockViewModelSchema>

export const ResourceBlockListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ResourceBlockViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ResourceBlockListViewModelSchema = z.infer<typeof ResourceBlockListViewModelSchema>

export const ResourceBlockUpdateModelSchema = z.strictObject({
  allDay: z.boolean().nullable().exactOptional(),
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ResourceBlockUpdateModelSchema = z.infer<typeof ResourceBlockUpdateModelSchema>

export const ResourceOptionsUpdateModelSchema = z.strictObject({
  bioLink: z.string().nullable().exactOptional(),
  bookingNotification: z.int32().nullable().exactOptional(),
  calendarAvailability: z
    .int32()
    .nullable()
    .meta({ description: '0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar' })
    .exactOptional(),
  displayColor: z.string().nullable().exactOptional(),
  effectiveDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  gender: z.string().nullable().exactOptional(),
  googleCalendarId: z.string().nullable().exactOptional(),
  hourly: z.number().nullable().exactOptional(),
  ignoreBusinessHours: z.boolean().nullable().exactOptional(),
  notificationType: z
    .int32()
    .nullable()
    .meta({ description: '0 = None, 1=Online Bookings 2=All Bookings.' })
    .exactOptional(),
  outlookCalendarId: z.string().nullable().exactOptional(),
  sortKey: z.int32().nullable().exactOptional(),
})

export type ResourceOptionsUpdateModelSchema = z.infer<typeof ResourceOptionsUpdateModelSchema>

export const ResourceBulkUpdateModelSchema = z.strictObject({
  address: AddressUpdateModelSchema.exactOptional(),
  availability: AvailabilityInputModelSchema.exactOptional(),
  contact: ContactUpdateModelSchema.exactOptional(),
  customFields: CustomFieldUpdateModelSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  groupId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  options: ResourceOptionsUpdateModelSchema.exactOptional(),
  recurringAvailability: z.boolean().nullable().exactOptional(),
  serviceIds: z.array(z.string()).nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type ResourceBulkUpdateModelSchema = z.infer<typeof ResourceBulkUpdateModelSchema>

export const ResourceGroupInputModelSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type ResourceGroupInputModelSchema = z.infer<typeof ResourceGroupInputModelSchema>

export const ResourceGroupViewModelSchema = z.strictObject({
  bookingNotification: z.int32().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
})

export type ResourceGroupViewModelSchema = z.infer<typeof ResourceGroupViewModelSchema>

export const ResourceGroupListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ResourceGroupViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ResourceGroupListViewModelSchema = z.infer<typeof ResourceGroupListViewModelSchema>

export const ResourceGroupUpdateModelSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type ResourceGroupUpdateModelSchema = z.infer<typeof ResourceGroupUpdateModelSchema>

export const ResourceHourViewModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type ResourceHourViewModelSchema = z.infer<typeof ResourceHourViewModelSchema>

export const ResourceHoursViewModelSchema = z.strictObject({
  fri: ResourceHourViewModelSchema.exactOptional(),
  mon: ResourceHourViewModelSchema.exactOptional(),
  sat: ResourceHourViewModelSchema.exactOptional(),
  sun: ResourceHourViewModelSchema.exactOptional(),
  thu: ResourceHourViewModelSchema.exactOptional(),
  tue: ResourceHourViewModelSchema.exactOptional(),
  wed: ResourceHourViewModelSchema.exactOptional(),
})

export type ResourceHoursViewModelSchema = z.infer<typeof ResourceHoursViewModelSchema>

export const ResourceImageInputModelSchema = z.strictObject({
  imageFileData: z.string().nullable().exactOptional(),
  imageFileName: z.string().nullable().exactOptional(),
})

export type ResourceImageInputModelSchema = z.infer<typeof ResourceImageInputModelSchema>

export const ResourceOptionsInputModelSchema = z
  .strictObject({
    bioLink: z.string().nullable().exactOptional(),
    bookingNotification: z.int32().nullable().exactOptional(),
    calendarAvailability: z
      .int32()
      .nullable()
      .meta({ description: '0 = OnSched Availability, 1 = Google Calendar, 2 = Outlook Calendar' })
      .exactOptional(),
    displayColor: z.string().nullable().exactOptional(),
    effectiveDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    gender: z.string().nullable().exactOptional(),
    googleCalendarId: z.string().nullable().exactOptional(),
    hourly: z.number().nullable().exactOptional(),
    ignoreBusinessHours: z.boolean().nullable().exactOptional(),
    notificationType: z
      .int32()
      .nullable()
      .meta({ description: '0 = None, 1=Online Bookings 2=All Bookings.' })
      .exactOptional(),
    outlookCalendarId: z.string().nullable().exactOptional(),
    sortKey: z.int32().nullable().exactOptional(),
  })
  .meta({ description: 'Options for the new resource' })

export type ResourceOptionsInputModelSchema = z.infer<typeof ResourceOptionsInputModelSchema>

export const ResourceInputModelSchema = z.strictObject({
  address: AddressInputModelSchema.exactOptional(),
  availability: AvailabilityInputModelSchema.exactOptional(),
  contact: ContactInputModelSchema.exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  groupId: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  options: ResourceOptionsInputModelSchema.exactOptional(),
  recurringAvailability: z.boolean().nullable().exactOptional(),
  serviceIds: z.array(z.string()).nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type ResourceInputModelSchema = z.infer<typeof ResourceInputModelSchema>

export const ResourceServiceViewModelSchema = z.strictObject({
  object: z.string().nullable().exactOptional(),
  serviceId: z.int32().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
})

export type ResourceServiceViewModelSchema = z.infer<typeof ResourceServiceViewModelSchema>

export const ResourceViewModelSchema = z.strictObject({
  address: AddressViewModelSchema.exactOptional(),
  availability: ResourceHoursViewModelSchema.exactOptional(),
  bioLink: z.string().nullable().exactOptional(),
  bookingNotification: z.int32().exactOptional(),
  calendarAvailability: z.int32().exactOptional(),
  contact: ContactViewModelSchema.exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  effectiveDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  gender: z.string().nullable().exactOptional(),
  googleCalendarAuthUrl: z.string().nullable().exactOptional(),
  googleCalendarAuthorized: z.boolean().exactOptional(),
  googleCalendarId: z.string().nullable().exactOptional(),
  groupId: z.int32().nullable().exactOptional(),
  hourly: z.number().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  ignoreBusinessHours: z.boolean().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  notificationType: z.int32().exactOptional(),
  object: z.string().nullable().exactOptional(),
  options: ResourceOptionsInputModelSchema.exactOptional(),
  outlookCalendarAuthUrl: z.string().nullable().exactOptional(),
  outlookCalendarAuthorized: z.boolean().exactOptional(),
  outlookCalendarId: z.string().nullable().exactOptional(),
  phone: PhoneViewModelSchema.exactOptional(),
  recurringAvailability: z.boolean().nullable().exactOptional(),
  services: z.array(ResourceServiceViewModelSchema).nullable().exactOptional(),
  skypeName: z.string().nullable().exactOptional(),
  sortKey: z.int32().exactOptional(),
  timezoneIana: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
  timezoneOffset: z.int32().nullable().exactOptional(),
})

export type ResourceViewModelSchema = z.infer<typeof ResourceViewModelSchema>

export const ResourceListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ResourceViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ResourceListViewModelSchema = z.infer<typeof ResourceListViewModelSchema>

export const ResourceUpdateModelSchema = z.strictObject({
  address: AddressUpdateModelSchema.exactOptional(),
  availability: AvailabilityInputModelSchema.exactOptional(),
  contact: ContactUpdateModelSchema.exactOptional(),
  customFields: CustomFieldUpdateModelSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  groupId: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  options: ResourceOptionsUpdateModelSchema.exactOptional(),
  recurringAvailability: z.boolean().nullable().exactOptional(),
  serviceIds: z.array(z.string()).nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type ResourceUpdateModelSchema = z.infer<typeof ResourceUpdateModelSchema>

export const ResourcesInputModelSchema = z.strictObject({
  resources: z.array(ResourceInputModelSchema).nullable().exactOptional(),
})

export type ResourcesInputModelSchema = z.infer<typeof ResourcesInputModelSchema>

export const ResourcesUpdateModelSchema = z.strictObject({
  resources: z.array(ResourceBulkUpdateModelSchema).nullable().exactOptional(),
})

export type ResourcesUpdateModelSchema = z.infer<typeof ResourcesUpdateModelSchema>

export const ScheduleInputModelSchema = z.strictObject({
  availability: AvailabilityInputModelSchema.exactOptional(),
  bookingsPerSlot: z.int32().exactOptional(),
  interval: z.int32().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ScheduleInputModelSchema = z.infer<typeof ScheduleInputModelSchema>

export const ScheduleViewModelSchema = z.strictObject({
  availability: CalendarHoursViewModelSchema.exactOptional(),
  bookingsPerSlot: z.int32().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  interval: z.int32().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  primary: z.boolean().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ScheduleViewModelSchema = z.infer<typeof ScheduleViewModelSchema>

export const ScheduleListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ScheduleViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ScheduleListViewModelSchema = z.infer<typeof ScheduleListViewModelSchema>

export const ScheduleUpdateModelSchema = z.strictObject({
  availability: AvailabilityInputModelSchema.exactOptional(),
  bookingsPerSlot: z.int32().exactOptional(),
  interval: z.int32().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  resourceGroupId: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ScheduleUpdateModelSchema = z.infer<typeof ScheduleUpdateModelSchema>

export const ServiceAllocationInputModelSchema = z.strictObject({
  bookingLimit: z.int32().exactOptional(),
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ServiceAllocationInputModelSchema = z.infer<typeof ServiceAllocationInputModelSchema>

export const ServiceAllocationViewModelSchema = z.strictObject({
  bookingCount: z.int32().exactOptional(),
  bookingLimit: z.int32().exactOptional(),
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  endDate: z.string().nullable().exactOptional(),
  endTime: z.int32().exactOptional(),
  id: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatViewModelSchema.exactOptional(),
  repeats: z.boolean().exactOptional(),
  resourceAddress: AddressViewModelSchema.exactOptional(),
  resourceDescription: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  resourceImageUrl: z.string().nullable().exactOptional(),
  resourceName: z.string().nullable().exactOptional(),
  resourcePhone: PhoneViewModelSchema.exactOptional(),
  serviceDescription: z.string().nullable().exactOptional(),
  serviceDuration: z.int32().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  serviceImageUrl: z.string().nullable().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
  startDate: z.string().nullable().exactOptional(),
  startTime: z.int32().exactOptional(),
  timezoneName: z.string().nullable().exactOptional(),
  timezoneOffset: z.int32().nullable().exactOptional(),
})

export type ServiceAllocationViewModelSchema = z.infer<typeof ServiceAllocationViewModelSchema>

export const ServiceAllocationListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ServiceAllocationViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ServiceAllocationListViewModelSchema = z.infer<
  typeof ServiceAllocationListViewModelSchema
>

export const ServiceAllocationUpdateModelSchema = z.strictObject({
  bookingLimit: z.int32().exactOptional(),
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ServiceAllocationUpdateModelSchema = z.infer<typeof ServiceAllocationUpdateModelSchema>

export const ServiceAllocationsInputModelSchema = z.strictObject({
  serviceAllocations: z.array(ServiceAllocationInputModelSchema).nullable().exactOptional(),
})

export type ServiceAllocationsInputModelSchema = z.infer<typeof ServiceAllocationsInputModelSchema>

export const ServiceAvailabilityViewModelSchema = z.strictObject({
  ignoreBusinessHours: z.boolean().exactOptional(),
  serviceId: z.int32().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
  weekdays: AvailabilityViewModel2Schema.exactOptional(),
})

export type ServiceAvailabilityViewModelSchema = z.infer<typeof ServiceAvailabilityViewModelSchema>

export const ServiceBlockInputModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatInputModelSchema.exactOptional(),
  repeats: z.boolean().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ServiceBlockInputModelSchema = z.infer<typeof ServiceBlockInputModelSchema>

export const ServiceBlockViewModelSchema = z.strictObject({
  deletedStatus: z.boolean().exactOptional(),
  deletedTime: z.string().nullable().exactOptional(),
  endDate: z.string().nullable().exactOptional(),
  endTime: z.int32().exactOptional(),
  id: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatViewModelSchema.exactOptional(),
  repeats: z.boolean().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  startDate: z.string().nullable().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type ServiceBlockViewModelSchema = z.infer<typeof ServiceBlockViewModelSchema>

export const ServiceBlockListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ServiceBlockViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ServiceBlockListViewModelSchema = z.infer<typeof ServiceBlockListViewModelSchema>

export const ServiceBlockUpdateModelSchema = z.strictObject({
  endDate: z.iso.date().nullable().exactOptional(),
  endTime: z.int32().nullable().exactOptional(),
  reason: z.string().nullable().exactOptional(),
  repeat: RepeatUpdateModelSchema.exactOptional(),
  repeats: z.boolean().nullable().exactOptional(),
  startDate: z.iso.date().nullable().exactOptional(),
  startTime: z.int32().nullable().exactOptional(),
})

export type ServiceBlockUpdateModelSchema = z.infer<typeof ServiceBlockUpdateModelSchema>

export const ServiceCalendarInputModelSchema = z.strictObject({
  calendarId: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
})

export type ServiceCalendarInputModelSchema = z.infer<typeof ServiceCalendarInputModelSchema>

export const ServiceCalendarViewModelSchema = z.strictObject({
  calendarId: z.string().nullable().exactOptional(),
  calendarName: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  serviceId: z.string().nullable().exactOptional(),
  serviceName: z.string().nullable().exactOptional(),
})

export type ServiceCalendarViewModelSchema = z.infer<typeof ServiceCalendarViewModelSchema>

export const ServiceFeesInputModelSchema = z.strictObject({
  cancellationFeeAmount: z.number().exactOptional(),
  cancellationFeeTaxable: z.boolean().exactOptional(),
  feeAmount: z.number().exactOptional(),
  feeTaxable: z.boolean().exactOptional(),
  nonRefundable: z.boolean().exactOptional(),
})

export type ServiceFeesInputModelSchema = z.infer<typeof ServiceFeesInputModelSchema>

export const ServiceFeesUpdateModelSchema = z.strictObject({
  cancellationFeeAmount: z.number().nullable().exactOptional(),
  cancellationFeeTaxable: z.boolean().nullable().exactOptional(),
  feeAmount: z.number().nullable().exactOptional(),
  feeTaxable: z.boolean().nullable().exactOptional(),
  nonRefundable: z.boolean().nullable().exactOptional(),
})

export type ServiceFeesUpdateModelSchema = z.infer<typeof ServiceFeesUpdateModelSchema>

export const ServiceGroupInputModelSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  type: z.int32().nullable().exactOptional(),
})

export type ServiceGroupInputModelSchema = z.infer<typeof ServiceGroupInputModelSchema>

export const ServiceGroupViewModelSchema = z.strictObject({
  companyId: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  isDeleted: z.boolean().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  object: z.string().nullable().exactOptional(),
  type: z.int32().exactOptional(),
})

export type ServiceGroupViewModelSchema = z.infer<typeof ServiceGroupViewModelSchema>

export const ServiceGroupListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ServiceGroupViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ServiceGroupListViewModelSchema = z.infer<typeof ServiceGroupListViewModelSchema>

export const ServiceHourViewModelSchema = z.strictObject({
  endTime: z.int32().exactOptional(),
  startTime: z.int32().exactOptional(),
})

export type ServiceHourViewModelSchema = z.infer<typeof ServiceHourViewModelSchema>

export const ServiceHoursViewModelSchema = z.strictObject({
  fri: ServiceHourViewModelSchema.exactOptional(),
  mon: ServiceHourViewModelSchema.exactOptional(),
  sat: ServiceHourViewModelSchema.exactOptional(),
  sun: ServiceHourViewModelSchema.exactOptional(),
  thu: ServiceHourViewModelSchema.exactOptional(),
  tue: ServiceHourViewModelSchema.exactOptional(),
  wed: ServiceHourViewModelSchema.exactOptional(),
})

export type ServiceHoursViewModelSchema = z.infer<typeof ServiceHoursViewModelSchema>

export const ServiceImageInputModelSchema = z.strictObject({
  imageFileData: z.string().nullable().exactOptional(),
  imageFileName: z.string().nullable().exactOptional(),
})

export type ServiceImageInputModelSchema = z.infer<typeof ServiceImageInputModelSchema>

export const ServiceOptionsInputModelSchema = z.strictObject({
  consumerPadding: z.boolean().nullable().exactOptional(),
  defaultService: z.boolean().nullable().exactOptional(),
  durationInterval: z.int32().nullable().exactOptional(),
  durationMax: z.int32().nullable().exactOptional(),
  durationMin: z.int32().nullable().exactOptional(),
  durationSelect: z.boolean().nullable().exactOptional(),
  padding: z.int32().nullable().exactOptional(),
})

export type ServiceOptionsInputModelSchema = z.infer<typeof ServiceOptionsInputModelSchema>

export const ServiceSettingsInputModelSchema = z.strictObject({
  bookAheadUnit: z.int32().nullable().exactOptional(),
  bookAheadValue: z.int32().nullable().exactOptional(),
  bookInAdvance: z.int32().nullable().exactOptional(),
})

export type ServiceSettingsInputModelSchema = z.infer<typeof ServiceSettingsInputModelSchema>

export const ServiceInputModelSchema = z.strictObject({
  availability: AvailabilityInputModelSchema.exactOptional(),
  bookingInterval: z.int32().exactOptional(),
  bookingLimit: z.int32().exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  duration: z.int32().exactOptional(),
  fees: ServiceFeesInputModelSchema.exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  maxCapacity: z.int32().exactOptional(),
  maxGroupSize: z.int32().exactOptional(),
  mediaPageUrl: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  options: ServiceOptionsInputModelSchema.exactOptional(),
  public: z.boolean().exactOptional(),
  serviceGroupId: z.string().nullable().exactOptional(),
  settings: ServiceSettingsInputModelSchema.exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ServiceInputModelSchema = z.infer<typeof ServiceInputModelSchema>

export const ServiceViewModelSchema = z.strictObject({
  availability: ServiceHoursViewModelSchema.exactOptional(),
  bookAheadUnit: z.int32().exactOptional(),
  bookAheadValue: z.int32().exactOptional(),
  bookInAdvance: z.int32().exactOptional(),
  bookingInterval: z.int32().exactOptional(),
  bookingLimit: z.int32().exactOptional(),
  calendarId: z.string().nullable().exactOptional(),
  calendarResourceGroupId: z.string().nullable().exactOptional(),
  cancellationFeeAmount: z.number().exactOptional(),
  cancellationFeeTaxable: z.boolean().exactOptional(),
  companyId: z.string().nullable().exactOptional(),
  consumerPadding: z.boolean().exactOptional(),
  customFields: CustomFieldInputModelSchema.exactOptional(),
  dailyBookingLimitCount: z.int32().exactOptional(),
  dailyBookingLimitMinutes: z.int32().exactOptional(),
  defaultService: z.boolean().exactOptional(),
  description: z.string().nullable().exactOptional(),
  duration: z.int32().exactOptional(),
  durationInterval: z.int32().exactOptional(),
  durationMax: z.int32().exactOptional(),
  durationMin: z.int32().exactOptional(),
  durationSelect: z.boolean().exactOptional(),
  feeAmount: z.number().exactOptional(),
  feeTaxable: z.boolean().exactOptional(),
  id: z.string().nullable().exactOptional(),
  imageUrl: z.string().nullable().exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  maxBookingLimit: z.int32().exactOptional(),
  maxCapacity: z.int32().exactOptional(),
  maxGroupSize: z.int32().exactOptional(),
  maxResourceBookingLimit: z.int32().exactOptional(),
  mediaPageUrl: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  nonRefundable: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  padding: z.int32().exactOptional(),
  roundRobin: z.int32().exactOptional(),
  serviceGroupId: z.int32().nullable().exactOptional(),
  serviceGroupName: z.string().nullable().exactOptional(),
  showOnline: z.boolean().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ServiceViewModelSchema = z.infer<typeof ServiceViewModelSchema>

export const ServiceListViewModelSchema = z.strictObject({
  count: z.int32().exactOptional(),
  data: z.array(ServiceViewModelSchema).nullable().exactOptional(),
  hasMore: z.boolean().exactOptional(),
  object: z.string().nullable().exactOptional(),
  total: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type ServiceListViewModelSchema = z.infer<typeof ServiceListViewModelSchema>

export const ServiceOptionsUpdateModelSchema = z.strictObject({
  consumerPadding: z.boolean().nullable().exactOptional(),
  defaultService: z.boolean().nullable().exactOptional(),
  durationInterval: z.int32().nullable().exactOptional(),
  durationMax: z.int32().nullable().exactOptional(),
  durationMin: z.int32().nullable().exactOptional(),
  durationSelect: z.boolean().nullable().exactOptional(),
  padding: z.int32().nullable().exactOptional(),
})

export type ServiceOptionsUpdateModelSchema = z.infer<typeof ServiceOptionsUpdateModelSchema>

export const ServiceSettingsUpdateModelSchema = z.strictObject({
  bookAheadUnit: z.int32().nullable().exactOptional(),
  bookAheadValue: z.int32().nullable().exactOptional(),
  bookInAdvance: z.int32().nullable().exactOptional(),
})

export type ServiceSettingsUpdateModelSchema = z.infer<typeof ServiceSettingsUpdateModelSchema>

export const ServiceUpdateModelSchema = z.strictObject({
  availability: AvailabilityInputModelSchema.exactOptional(),
  bookingInterval: z.int32().nullable().exactOptional(),
  bookingLimit: z.int32().nullable().exactOptional(),
  customFields: CustomFieldUpdateModelSchema.exactOptional(),
  description: z.string().nullable().exactOptional(),
  duration: z.int32().nullable().exactOptional(),
  fees: ServiceFeesUpdateModelSchema.exactOptional(),
  locationId: z.string().nullable().exactOptional(),
  maxCapacity: z.int32().nullable().exactOptional(),
  maxGroupSize: z.int32().nullable().exactOptional(),
  mediaPageUrl: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  options: ServiceOptionsUpdateModelSchema.exactOptional(),
  public: z.boolean().nullable().exactOptional(),
  serviceGroupId: z.string().nullable().exactOptional(),
  settings: ServiceSettingsUpdateModelSchema.exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type ServiceUpdateModelSchema = z.infer<typeof ServiceUpdateModelSchema>

export const SystemTimezoneViewModelSchema = z.strictObject({
  baseUtcOffset: z.int32().exactOptional(),
  daylightName: z.string().nullable().exactOptional(),
  displayName: z.string().nullable().exactOptional(),
  standardName: z.string().nullable().exactOptional(),
  supportsDaylightSavingTime: z.boolean().exactOptional(),
  timezoneIana: z.string().nullable().exactOptional(),
  timezoneId: z.string().nullable().exactOptional(),
})

export type SystemTimezoneViewModelSchema = z.infer<typeof SystemTimezoneViewModelSchema>

export const TimezonesViewModelSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  region: z.string().nullable().exactOptional(),
  timezoneIanna: z.string().nullable().exactOptional(),
  tzOffset: z.int32().exactOptional(),
})

export type TimezonesViewModelSchema = z.infer<typeof TimezonesViewModelSchema>

export const TimezoneViewModelSchema = z.strictObject({
  object: z.string().nullable().exactOptional(),
  regions: z.array(z.string()).nullable().exactOptional(),
  timezones: z.array(TimezonesViewModelSchema).nullable().exactOptional(),
})

export type TimezoneViewModelSchema = z.infer<typeof TimezoneViewModelSchema>
