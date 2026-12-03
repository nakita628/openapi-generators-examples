import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const setupRouter = t.router({
  getSetupV1Appointments: t.procedure
    .input(
      v.partial(
        v.object({
          locationId: v.string(),
          email: v.string(),
          lastname: v.string(),
          serviceId: v.string(),
          calendarId: v.string(),
          resourceId: v.string(),
          customerId: v.string(),
          serviceAllocationId: v.string(),
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          status: v.string(),
          bookedBy: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(AppointmentListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1AppointmentsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AppointmentViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1AppointmentsIdReassignResourceResourceId: t.procedure
    .input(v.object({ id: v.string(), resourceId: v.string() }))
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Businessusers: t.procedure
    .input(
      v.partial(
        v.object({
          locationId: v.string(),
          email: v.string(),
          role: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(BusinessUserListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Businessusers: t.procedure
    .input(BusinessUserInputModelSchema)
    .output(BusinessUserViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersPermissions: t.procedure
    .input(
      v.partial(
        v.object({
          role: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(BusinessPermissionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersEmailCompanies: t.procedure
    .input(
      v.object({
        email: v.string(),
        searchText: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(AuthorizedCompanyListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BusinessUserViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1BusinessusersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1BusinessusersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSetupV1Calendars: t.procedure
    .input(
      v.partial(
        v.object({
          locationId: v.string(),
          deleted: v.boolean(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(ScheduleListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Calendars: t.procedure
    .input(ScheduleInputModelSchema)
    .output(ScheduleViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsBlockId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CalendarsBlockId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CalendarBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsBlocksId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CalendarBlockViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ScheduleViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CalendarsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ScheduleViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CalendarsIdBlock: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsIdBlocks: t.procedure
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(CalendarBlockListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsIdRecover: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ScheduleViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsIdServices: t.procedure
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Companies: t.procedure.output(CompanyViewModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSetupV1Companies: t.procedure
    .input(CompanyUpdateModelSchema)
    .output(CompanyViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Companies: t.procedure
    .input(CompanyInputModelSchema)
    .output(CompanyViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesDomains: t.procedure.output(CompanyDomainListViewModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSetupV1CompaniesDomains: t.procedure
    .input(CompanyDomainInputModelSchema)
    .output(CompanyDomainViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesDomainsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CompanyDomainViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CompaniesDomainsId: t.procedure
    .input(v.object({ id: v.string(), domain: v.optional(v.nullable(v.string())) }))
    .output(CompanyDomainViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesDomainsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CompanyDomainViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesEmailTemplates: t.procedure
    .output(EmailTemplateListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesEmailTemplatesMaster: t.procedure
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CompaniesEmailTemplatesMaster: t.procedure
    .input(MasterTemplateSettingsInputModelSchema)
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesEmailTemplatesMaster: t.procedure
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesEmailTemplatesTemplateName: t.procedure
    .input(v.object({ templateName: v.string() }))
    .output(ContentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesRegions: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(RegionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CompaniesRegions: t.procedure
    .input(RegionInputModelSchema)
    .output(RegionViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesRegionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RegionViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CompaniesRegionsId: t.procedure
    .input(v.object({ id: v.string(), name: v.optional(v.nullable(v.string())) }))
    .output(RegionViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesRegionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RegionViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesTimezonesDate: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Customers: t.procedure
    .input(
      v.partial(
        v.object({
          locationId: v.string(),
          groupId: v.string(),
          email: v.string(),
          lastname: v.string(),
          deleted: v.boolean(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(CustomerListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CustomersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CustomerViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CustomersIdPrivacy: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CustomerPrivacyViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Locations: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          serviceId: v.string(),
          friendlyId: v.string(),
          deleted: v.boolean(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(LocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Locations: t.procedure
    .input(LocationInputModelSchema)
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsBulk: t.procedure
    .input(LocationsInputModelSchema)
    .output(v.array(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsServicesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BusinessServiceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsServicesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        removeRegion: v.optional(v.boolean()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdAppointmentreminders: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AppointmentReminderViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdAppointmentreminders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdDeleteallimages: t.procedure
    .input(v.object({ id: v.string(), uppercase: v.optional(v.boolean()) }))
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdDeleteimage: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplates: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EmailTemplateListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdEmailTemplates: t.procedure
    .input(
      v.object({
        id: v.string(),
        templateContent: v.optional(v.nullable(v.string())),
        templateName: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ContentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdEmailTemplatesMaster: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplatesTemplateName: t.procedure
    .input(v.object({ id: v.string(), templateName: v.string() }))
    .output(ContentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdEmailTemplatesTemplateName: t.procedure
    .input(v.object({ id: v.string(), templateName: v.string() }))
    .output(ContentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdGoogleServiceAccount: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdGoogleServiceAccount: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdHolidaysHolidayIdClosed: t.procedure
    .input(v.object({ id: v.string(), holidayId: v.string(), closed: v.boolean() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdRecover: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdServices: t.procedure
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(BusinessServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdServices: t.procedure
    .input(v.object({ id: v.string(), body: v.array(v.string()) }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdServices: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdSettingsScopeSettingsScope: t.procedure
    .input(v.object({ id: v.string(), settingsScope: v.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdUploadimage: t.procedure
    .input(
      v.object({
        id: v.string(),
        imageFileData: v.optional(v.nullable(v.string())),
        imageFileName: v.optional(v.nullable(v.string())),
      }),
    )
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Resourcegroups: t.procedure
    .input(
      v.partial(
        v.object({
          locationId: v.string(),
          deleted: v.boolean(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(ResourceGroupListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Resourcegroups: t.procedure
    .input(ResourceGroupInputModelSchema)
    .output(ResourceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcegroupsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcegroupsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        description: v.optional(v.nullable(v.string())),
        email: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ResourceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcegroupsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcegroupsIdRecover: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Resources: t.procedure
    .input(
      v.partial(
        v.object({
          locationId: v.string(),
          resourceGroupId: v.string(),
          email: v.string(),
          name: v.string(),
          deleted: v.boolean(),
          googleAuthReturnUrl: v.string(),
          outlookAuthReturnUrl: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Resources: t.procedure
    .input(
      v.partial(
        v.object({
          googleAuthReturnUrl: v.string(),
          outlookAuthReturnUrl: v.string(),
          address: AddressInputModelSchema,
          availability: AvailabilityInputModelSchema,
          contact: ContactInputModelSchema,
          customFields: CustomFieldInputModelSchema,
          description: v.nullable(v.string()),
          email: v.nullable(v.string()),
          groupId: v.nullable(v.string()),
          locationId: v.nullable(v.string()),
          name: v.nullable(v.string()),
          options: ResourceOptionsInputModelSchema,
          recurringAvailability: v.nullable(v.boolean()),
          serviceIds: v.nullable(v.array(v.string())),
          timezoneId: v.nullable(v.string()),
        }),
      ),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesAllocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceAllocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesAllocationsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesAllocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesBlockId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesBlockId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesBlocksId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceBlockViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          googleAuthReturnUrl: v.string(),
          outlookAuthReturnUrl: v.string(),
          resources: v.nullable(v.array(ResourceBulkUpdateModelSchema)),
        }),
      ),
    )
    .output(v.array(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          googleAuthReturnUrl: v.string(),
          outlookAuthReturnUrl: v.string(),
          resources: v.nullable(v.array(ResourceInputModelSchema)),
        }),
      ),
    )
    .output(v.array(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesTimezones: t.procedure.output(SystemTimezoneViewModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSetupV1ResourcesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        googleAuthReturnUrl: v.optional(v.string()),
        outlookAuthReturnUrl: v.optional(v.string()),
      }),
    )
    .output(ResourceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdAllocations: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ResourceAllocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdAllocations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdAvailability: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceAvailabilityViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdAvailability: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdBlock: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdBlocks: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ResourceBlockListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddress: t.procedure
    .input(
      v.object({
        id: v.string(),
        googleEmailAddress: v.string(),
        googleAuthReturnUrl: v.optional(v.string()),
      }),
    )
    .output(CalendarAuthViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddress: t.procedure
    .input(
      v.object({
        id: v.string(),
        outlookEmailAddress: v.string(),
        outlookAuthReturnUrl: v.optional(v.string()),
      }),
    )
    .output(CalendarAuthViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesIdDeleteimage: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdReassignAppointmentsResourceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdRecover: t.procedure
    .input(
      v.object({
        id: v.string(),
        googleAuthReturnUrl: v.optional(v.string()),
        outlookAuthReturnUrl: v.optional(v.string()),
      }),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdServices: t.procedure
    .input(v.object({ id: v.string(), body: v.array(v.string()) }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdServices: t.procedure
    .input(v.object({ id: v.string(), body: v.array(v.string()) }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesIdServices: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdUploadimage: t.procedure
    .input(
      v.object({
        id: v.string(),
        imageFileData: v.optional(v.nullable(v.string())),
        imageFileName: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Servicegroups: t.procedure
    .input(
      v.partial(
        v.object({
          locationId: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(ServiceGroupListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Servicegroups: t.procedure
    .input(ServiceGroupInputModelSchema)
    .output(ServiceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicegroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ServiceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicegroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicegroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ServiceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicegroupsIdRecover: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ServiceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Services: t.procedure
    .input(
      v.partial(
        v.object({
          locationId: v.string(),
          serviceGroupId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deleted: v.boolean(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(ServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Services: t.procedure
    .input(ServiceInputModelSchema)
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesAllocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ServiceAllocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesAllocationsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesAllocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ServiceAllocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesBlockId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesBlockId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesBlocksId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceBlockViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesCalendar: t.procedure
    .input(ServiceCalendarInputModelSchema)
    .output(ServiceCalendarViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesCalendarId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ServiceCalendarViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ServiceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdAllocations: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ServiceAllocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdAllocations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdAllocationsBulk: t.procedure
    .input(
      v.object({
        id: v.string(),
        serviceAllocations: v.optional(v.nullable(v.array(ServiceAllocationInputModelSchema))),
      }),
    )
    .output(v.array(ServiceAllocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdAvailability: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ServiceAvailabilityViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesIdAvailability: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdBlock: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdBlocks: t.procedure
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
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ServiceBlockListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdCalendar: t.procedure
    .input(v.object({ id: v.string(), locationId: v.optional(v.string()) }))
    .output(ServiceCalendarViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesIdDeleteimage: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesIdRecover: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdResources: t.procedure
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        googleAuthReturnUrl: v.optional(v.string()),
        outlookAuthReturnUrl: v.optional(v.string()),
      }),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdUploadimage: t.procedure
    .input(
      v.object({
        id: v.string(),
        imageFileData: v.optional(v.nullable(v.string())),
        imageFileName: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
