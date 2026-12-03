import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          lastname: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
          calendarId: Schema.optionalKey(Schema.String),
          resourceId: Schema.optionalKey(Schema.String),
          customerId: Schema.optionalKey(Schema.String),
          serviceAllocationId: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.String),
          bookedBy: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppointmentListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1AppointmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppointmentViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1AppointmentsIdReassignResourceResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, resourceId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AppointmentViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Businessusers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessUserListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Businessusers: t.procedure
    .input(Schema.toStandardSchemaV1(BusinessUserInputModelSchema))
    .output(Schema.toStandardSchemaV1(BusinessUserViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessPermissionListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersEmailCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String,
          searchText: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorizedCompanyListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BusinessUserViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1BusinessusersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          role: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sendRegistrationInvite: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessUserViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1BusinessusersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Calendars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          deleted: Schema.optionalKey(Schema.Boolean),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Calendars: t.procedure
    .input(Schema.toStandardSchemaV1(ScheduleInputModelSchema))
    .output(Schema.toStandardSchemaV1(ScheduleViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          repeat: Schema.optionalKey(RepeatInputModelSchema),
          repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CalendarsBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CalendarBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsBlocksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CalendarBlockViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScheduleViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          availability: Schema.optionalKey(AvailabilityInputModelSchema),
          bookingsPerSlot: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          resourceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          type: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CalendarsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScheduleViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CalendarsIdBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          repeat: Schema.optionalKey(RepeatInputModelSchema),
          repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsIdBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarBlockListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsIdRecover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScheduleViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Companies: t.procedure
    .output(Schema.toStandardSchemaV1(CompanyViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1Companies: t.procedure
    .input(Schema.toStandardSchemaV1(CompanyUpdateModelSchema))
    .output(Schema.toStandardSchemaV1(CompanyViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Companies: t.procedure
    .input(Schema.toStandardSchemaV1(CompanyInputModelSchema))
    .output(Schema.toStandardSchemaV1(CompanyViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesDomains: t.procedure
    .output(Schema.toStandardSchemaV1(CompanyDomainListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CompaniesDomains: t.procedure
    .input(Schema.toStandardSchemaV1(CompanyDomainInputModelSchema))
    .output(Schema.toStandardSchemaV1(CompanyDomainViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesDomainsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CompanyDomainViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CompaniesDomainsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          domain: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyDomainViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesDomainsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CompanyDomainViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesEmailTemplates: t.procedure
    .output(Schema.toStandardSchemaV1(EmailTemplateListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesEmailTemplatesMaster: t.procedure
    .output(Schema.toStandardSchemaV1(MasterEmailTemplateSettingsViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CompaniesEmailTemplatesMaster: t.procedure
    .input(Schema.toStandardSchemaV1(MasterTemplateSettingsInputModelSchema))
    .output(Schema.toStandardSchemaV1(MasterEmailTemplateSettingsViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesEmailTemplatesMaster: t.procedure
    .output(Schema.toStandardSchemaV1(MasterEmailTemplateSettingsViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesEmailTemplatesTemplateName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ templateName: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContentResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CompaniesRegions: t.procedure
    .input(Schema.toStandardSchemaV1(RegionInputModelSchema))
    .output(Schema.toStandardSchemaV1(RegionViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesRegionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RegionViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CompaniesRegionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesRegionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RegionViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesTimezonesDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimezoneViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Customers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          lastname: Schema.optionalKey(Schema.String),
          deleted: Schema.optionalKey(Schema.Boolean),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CustomersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomerViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CustomersIdPrivacy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomerPrivacyViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Locations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
          friendlyId: Schema.optionalKey(Schema.String),
          deleted: Schema.optionalKey(Schema.Boolean),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Locations: t.procedure
    .input(Schema.toStandardSchemaV1(LocationInputModelSchema))
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(LocationsInputModelSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(LocationViewModelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BusinessServiceViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          removeRegion: Schema.optionalKey(Schema.Boolean),
          address: Schema.optionalKey(AddressUpdateModelSchema),
          adminEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
          adminName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          appointmentReminders: Schema.optionalKey(AppointmentRemindersInputModelSchema),
          businessHours: Schema.optionalKey(BusinessHoursUpdateModelSchema),
          defaults: Schema.optionalKey(BusinessDefaultsUpdateModelSchema),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fax: Schema.optionalKey(Schema.NullOr(Schema.String)),
          friendlyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
          regionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          settings: Schema.optionalKey(OnlineSettingsUpdateModelSchema),
          timezoneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          website: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdAppointmentreminders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppointmentReminderViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdAppointmentreminders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          emailFirstReminder: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          emailFirstReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          emailSecondReminder: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          emailSecondReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          smsFirstReminder: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          smsFirstReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          smsSecondReminder: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          smsSecondReminderInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdDeleteallimages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, uppercase: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdDeleteimage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmailTemplateListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdEmailTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          templateContent: Schema.optionalKey(Schema.NullOr(Schema.String)),
          templateName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MasterEmailTemplateSettingsViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          centerEmailContent: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          centerEmailContentPanel: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          centerEmailFooter: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          contentBackgroundColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          contentColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          contentLinkColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          emailBackgroundColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          emailColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          emailLinkColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          footerFontSize: Schema.optionalKey(Schema.NullOr(Schema.String)),
          footerLogoHeight: Schema.optionalKey(Schema.NullOr(Schema.String)),
          footerLogoPadding: Schema.optionalKey(Schema.NullOr(Schema.String)),
          footerPanelEmailContact: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          footerPanelPhoneContact: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          footerPanelWebsiteContact: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          headerLogoHeight: Schema.optionalKey(Schema.NullOr(Schema.String)),
          headerLogoPadding: Schema.optionalKey(Schema.NullOr(Schema.String)),
          panelBackgroundColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          panelColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          panelLinkColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          privacyPolicyLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
          showContentPanel: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          showFooterLogo: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          showFooterPanel: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          showHeaderLogo: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          showHeaderPanel: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MasterEmailTemplateSettingsViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MasterEmailTemplateSettingsViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplatesTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, templateName: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ContentResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdEmailTemplatesTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, templateName: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ContentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdGoogleServiceAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          auth_provider_x509_cert_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
          client_email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          client_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          client_x509_cert_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          private_key: Schema.optionalKey(Schema.NullOr(Schema.String)),
          private_key_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          project_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          token_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
          type: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleServiceAccountCredsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdGoogleServiceAccount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdHolidaysHolidayIdClosed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, holidayId: Schema.String, closed: Schema.Boolean }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdRecover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessServiceListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdServices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdSettingsScopeSettingsScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, settingsScope: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdUploadimage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          imageFileData: Schema.optionalKey(Schema.NullOr(Schema.String)),
          imageFileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Resourcegroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          deleted: Schema.optionalKey(Schema.Boolean),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceGroupListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Resourcegroups: t.procedure
    .input(Schema.toStandardSchemaV1(ResourceGroupInputModelSchema))
    .output(Schema.toStandardSchemaV1(ResourceGroupViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcegroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceGroupViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcegroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceGroupViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcegroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceGroupViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcegroupsIdRecover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Resources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          resourceGroupId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          deleted: Schema.optionalKey(Schema.Boolean),
          googleAuthReturnUrl: Schema.optionalKey(Schema.String),
          outlookAuthReturnUrl: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Resources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          googleAuthReturnUrl: Schema.optionalKey(Schema.String),
          outlookAuthReturnUrl: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(AddressInputModelSchema),
          availability: Schema.optionalKey(AvailabilityInputModelSchema),
          contact: Schema.optionalKey(ContactInputModelSchema),
          customFields: Schema.optionalKey(CustomFieldInputModelSchema),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          options: Schema.optionalKey(ResourceOptionsInputModelSchema),
          recurringAvailability: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          serviceIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesAllocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceAllocationViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesAllocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          repeat: Schema.optionalKey(RepeatInputModelSchema),
          repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesAllocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          allDay: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          repeat: Schema.optionalKey(RepeatInputModelSchema),
          repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesBlocksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceBlockViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          googleAuthReturnUrl: Schema.optionalKey(Schema.String),
          outlookAuthReturnUrl: Schema.optionalKey(Schema.String),
          resources: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceBulkUpdateModelSchema))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ResourceViewModelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          googleAuthReturnUrl: Schema.optionalKey(Schema.String),
          outlookAuthReturnUrl: Schema.optionalKey(Schema.String),
          resources: Schema.optionalKey(Schema.NullOr(Schema.Array(ResourceInputModelSchema))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ResourceViewModelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesTimezones: t.procedure
    .output(Schema.toStandardSchemaV1(SystemTimezoneViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          googleAuthReturnUrl: Schema.optionalKey(Schema.String),
          outlookAuthReturnUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          googleAuthReturnUrl: Schema.optionalKey(Schema.String),
          outlookAuthReturnUrl: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(AddressUpdateModelSchema),
          availability: Schema.optionalKey(AvailabilityInputModelSchema),
          contact: Schema.optionalKey(ContactUpdateModelSchema),
          customFields: Schema.optionalKey(CustomFieldUpdateModelSchema),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          options: Schema.optionalKey(ResourceOptionsUpdateModelSchema),
          recurringAvailability: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          serviceIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          timezoneId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdAllocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceAllocationListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdAllocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          repeat: Schema.optionalKey(RepeatInputModelSchema),
          repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceAvailabilityViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdAvailability: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fri: Schema.optionalKey(WeekDayInputModelSchema),
          mon: Schema.optionalKey(WeekDayInputModelSchema),
          sat: Schema.optionalKey(WeekDayInputModelSchema),
          sun: Schema.optionalKey(WeekDayInputModelSchema),
          thu: Schema.optionalKey(WeekDayInputModelSchema),
          tue: Schema.optionalKey(WeekDayInputModelSchema),
          wed: Schema.optionalKey(WeekDayInputModelSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceAvailabilityViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          allDay: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          repeat: Schema.optionalKey(RepeatInputModelSchema),
          repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceBlockListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          googleEmailAddress: Schema.String,
          googleAuthReturnUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarAuthViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          outlookEmailAddress: Schema.String,
          outlookAuthReturnUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarAuthViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesIdDeleteimage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdReassignAppointmentsResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          resourceId: Schema.String,
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          calendarId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AppointmentViewModelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdRecover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          googleAuthReturnUrl: Schema.optionalKey(Schema.String),
          outlookAuthReturnUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesIdServices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdUploadimage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          imageFileData: Schema.optionalKey(Schema.NullOr(Schema.String)),
          imageFileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Servicegroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceGroupListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Servicegroups: t.procedure
    .input(Schema.toStandardSchemaV1(ServiceGroupInputModelSchema))
    .output(Schema.toStandardSchemaV1(ServiceGroupViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicegroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ServiceGroupViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicegroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceGroupViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicegroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ServiceGroupViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicegroupsIdRecover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ServiceGroupViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Services: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          serviceGroupId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          deleted: Schema.optionalKey(Schema.Boolean),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Services: t.procedure
    .input(Schema.toStandardSchemaV1(ServiceInputModelSchema))
    .output(Schema.toStandardSchemaV1(ServiceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesAllocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceAllocationViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesAllocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          bookingLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          repeat: Schema.optionalKey(RepeatInputModelSchema),
          repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAllocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesAllocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceAllocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          repeat: Schema.optionalKey(RepeatUpdateModelSchema),
          repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesBlocksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceBlockViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesCalendar: t.procedure
    .input(Schema.toStandardSchemaV1(ServiceCalendarInputModelSchema))
    .output(Schema.toStandardSchemaV1(ServiceCalendarViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesCalendarId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceCalendarViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ServiceViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          availability: Schema.optionalKey(AvailabilityInputModelSchema),
          bookingInterval: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          bookingLimit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          customFields: Schema.optionalKey(CustomFieldUpdateModelSchema),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          duration: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          fees: Schema.optionalKey(ServiceFeesUpdateModelSchema),
          locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          maxCapacity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          maxGroupSize: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          mediaPageUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          options: Schema.optionalKey(ServiceOptionsUpdateModelSchema),
          public: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          serviceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          settings: Schema.optionalKey(ServiceSettingsUpdateModelSchema),
          type: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdAllocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locationId: Schema.optionalKey(Schema.String),
          resourceId: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAllocationListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdAllocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          bookingLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          repeat: Schema.optionalKey(RepeatInputModelSchema),
          repeats: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAllocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdAllocationsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          serviceAllocations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ServiceAllocationInputModelSchema)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceAllocationViewModelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceAvailabilityViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesIdAvailability: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fri: Schema.optionalKey(WeekDayInputModelSchema),
          mon: Schema.optionalKey(WeekDayInputModelSchema),
          sat: Schema.optionalKey(WeekDayInputModelSchema),
          sun: Schema.optionalKey(WeekDayInputModelSchema),
          thu: Schema.optionalKey(WeekDayInputModelSchema),
          tue: Schema.optionalKey(WeekDayInputModelSchema),
          wed: Schema.optionalKey(WeekDayInputModelSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAvailabilityViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          endDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          endTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          repeat: Schema.optionalKey(RepeatInputModelSchema),
          repeats: Schema.optionalKey(Schema.Boolean),
          startDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          startTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceBlockViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceBlockListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdCalendar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, locationId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceCalendarViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesIdDeleteimage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesIdRecover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          googleAuthReturnUrl: Schema.optionalKey(Schema.String),
          outlookAuthReturnUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdUploadimage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          imageFileData: Schema.optionalKey(Schema.NullOr(Schema.String)),
          imageFileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
