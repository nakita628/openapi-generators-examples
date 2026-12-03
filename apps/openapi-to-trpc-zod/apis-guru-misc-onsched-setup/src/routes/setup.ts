import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        locationId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        calendarId: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        customerId: z.string().exactOptional(),
        serviceAllocationId: z.string().exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        status: z.string().exactOptional(),
        bookedBy: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(AppointmentListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1AppointmentsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AppointmentViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1AppointmentsIdReassignResourceResourceId: t.procedure
    .input(z.object({ id: z.string(), resourceId: z.string() }))
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Businessusers: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        role: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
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
      z.object({
        role: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(BusinessPermissionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersEmailCompanies: t.procedure
    .input(
      z.object({
        email: z.string(),
        searchText: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(AuthorizedCompanyListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1BusinessusersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BusinessUserViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1BusinessusersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        email: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        resourceId: z.string().nullable().exactOptional(),
        role: z.string().nullable().exactOptional(),
        sendRegistrationInvite: z.boolean().exactOptional(),
      }),
    )
    .output(BusinessUserViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1BusinessusersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSetupV1Calendars: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        deleted: z.boolean().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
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
      z.object({
        id: z.string(),
        endDate: z.iso.date().nullable().exactOptional(),
        endTime: z.int32().nullable().exactOptional(),
        reason: z.string().nullable().exactOptional(),
        repeat: RepeatInputModelSchema.exactOptional(),
        repeats: z.boolean().nullable().exactOptional(),
        startDate: z.iso.date().nullable().exactOptional(),
        startTime: z.int32().nullable().exactOptional(),
      }),
    )
    .output(CalendarBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CalendarsBlockId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CalendarBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsBlocksId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CalendarBlockViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ScheduleViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        availability: AvailabilityInputModelSchema.exactOptional(),
        bookingsPerSlot: z.int32().exactOptional(),
        interval: z.int32().exactOptional(),
        locationId: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        resourceGroupId: z.string().nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
      }),
    )
    .output(ScheduleViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CalendarsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ScheduleViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1CalendarsIdBlock: t.procedure
    .input(
      z.object({
        id: z.string(),
        endDate: z.iso.date().nullable().exactOptional(),
        endTime: z.int32().nullable().exactOptional(),
        reason: z.string().nullable().exactOptional(),
        repeat: RepeatInputModelSchema.exactOptional(),
        repeats: z.boolean().nullable().exactOptional(),
        startDate: z.iso.date().nullable().exactOptional(),
        startTime: z.int32().nullable().exactOptional(),
      }),
    )
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsIdBlocks: t.procedure
    .input(
      z.object({
        id: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(CalendarBlockListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CalendarsIdRecover: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ScheduleViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CalendarsIdServices: t.procedure
    .input(
      z.object({
        id: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(CompanyDomainViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CompaniesDomainsId: t.procedure
    .input(z.object({ id: z.string(), domain: z.string().nullable().exactOptional() }))
    .output(CompanyDomainViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesDomainsId: t.procedure
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ templateName: z.string() }))
    .output(ContentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesRegions: t.procedure
    .input(z.object({ offset: z.int32().exactOptional(), limit: z.int32().exactOptional() }))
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
    .input(z.object({ id: z.string() }))
    .output(RegionViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1CompaniesRegionsId: t.procedure
    .input(z.object({ id: z.string(), name: z.string().nullable().exactOptional() }))
    .output(RegionViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1CompaniesRegionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RegionViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CompaniesTimezonesDate: t.procedure
    .input(z.object({ date: z.iso.datetime({ offset: true }) }))
    .output(TimezoneViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Customers: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        deleted: z.boolean().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(CustomerListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CustomersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CustomerViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1CustomersIdPrivacy: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CustomerPrivacyViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Locations: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        friendlyId: z.string().exactOptional(),
        deleted: z.boolean().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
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
    .output(z.array(LocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsServicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BusinessServiceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsServicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        removeRegion: z.boolean().exactOptional(),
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
      }),
    )
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdAppointmentreminders: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AppointmentReminderViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdAppointmentreminders: t.procedure
    .input(
      z.object({
        id: z.string(),
        emailFirstReminder: z.int32().nullable().exactOptional(),
        emailFirstReminderInterval: z.int32().exactOptional(),
        emailSecondReminder: z.int32().nullable().exactOptional(),
        emailSecondReminderInterval: z.int32().exactOptional(),
        smsFirstReminder: z.int32().nullable().exactOptional(),
        smsFirstReminderInterval: z.int32().exactOptional(),
        smsSecondReminder: z.int32().nullable().exactOptional(),
        smsSecondReminderInterval: z.int32().exactOptional(),
      }),
    )
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdDeleteallimages: t.procedure
    .input(z.object({ id: z.string(), uppercase: z.boolean().exactOptional() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdDeleteimage: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplates: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EmailTemplateListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdEmailTemplates: t.procedure
    .input(
      z.object({
        id: z.string(),
        templateContent: z.string().nullable().exactOptional(),
        templateName: z.string().nullable().exactOptional(),
      }),
    )
    .output(ContentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(
      z.object({
        id: z.string(),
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
      }),
    )
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdEmailTemplatesMaster: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MasterEmailTemplateSettingsViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdEmailTemplatesTemplateName: t.procedure
    .input(z.object({ id: z.string(), templateName: z.string() }))
    .output(ContentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdEmailTemplatesTemplateName: t.procedure
    .input(z.object({ id: z.string(), templateName: z.string() }))
    .output(ContentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdGoogleServiceAccount: t.procedure
    .input(
      z.object({
        id: z.string(),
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
      }),
    )
    .output(GoogleServiceAccountCredsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdGoogleServiceAccount: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdHolidaysHolidayIdClosed: t.procedure
    .input(z.object({ id: z.string(), holidayId: z.string(), closed: z.boolean() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdRecover: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1LocationsIdServices: t.procedure
    .input(
      z.object({
        id: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(BusinessServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdServices: t.procedure
    .input(z.object({ id: z.string(), body: z.array(z.string()) }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1LocationsIdServices: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1LocationsIdSettingsScopeSettingsScope: t.procedure
    .input(z.object({ id: z.string(), settingsScope: z.string() }))
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1LocationsIdUploadimage: t.procedure
    .input(
      z.object({
        id: z.string(),
        imageFileData: z.string().nullable().exactOptional(),
        imageFileName: z.string().nullable().exactOptional(),
      }),
    )
    .output(LocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Resourcegroups: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        deleted: z.boolean().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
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
    .input(z.object({ id: z.string() }))
    .output(ResourceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcegroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        description: z.string().nullable().exactOptional(),
        email: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
      }),
    )
    .output(ResourceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcegroupsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcegroupsIdRecover: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Resources: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        resourceGroupId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        deleted: z.boolean().exactOptional(),
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1Resources: t.procedure
    .input(
      z.object({
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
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
      }),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesAllocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceAllocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesAllocationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        endDate: z.iso.date().nullable().exactOptional(),
        endTime: z.int32().nullable().exactOptional(),
        reason: z.string().nullable().exactOptional(),
        repeat: RepeatInputModelSchema.exactOptional(),
        repeats: z.boolean().nullable().exactOptional(),
        startDate: z.iso.date().nullable().exactOptional(),
        startTime: z.int32().nullable().exactOptional(),
      }),
    )
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesAllocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesBlockId: t.procedure
    .input(
      z.object({
        id: z.string(),
        allDay: z.boolean().nullable().exactOptional(),
        endDate: z.iso.date().nullable().exactOptional(),
        endTime: z.int32().nullable().exactOptional(),
        reason: z.string().nullable().exactOptional(),
        repeat: RepeatInputModelSchema.exactOptional(),
        repeats: z.boolean().nullable().exactOptional(),
        startDate: z.iso.date().nullable().exactOptional(),
        startTime: z.int32().nullable().exactOptional(),
      }),
    )
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesBlockId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesBlocksId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceBlockViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesBulk: t.procedure
    .input(
      z.object({
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
        resources: z.array(ResourceBulkUpdateModelSchema).nullable().exactOptional(),
      }),
    )
    .output(z.array(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesBulk: t.procedure
    .input(
      z.object({
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
        resources: z.array(ResourceInputModelSchema).nullable().exactOptional(),
      }),
    )
    .output(z.array(ResourceViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesTimezones: t.procedure.output(SystemTimezoneViewModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSetupV1ResourcesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    )
    .output(ResourceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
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
      }),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdAllocations: t.procedure
    .input(
      z.object({
        id: z.string(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(ResourceAllocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdAllocations: t.procedure
    .input(
      z.object({
        id: z.string(),
        endDate: z.iso.date().nullable().exactOptional(),
        endTime: z.int32().nullable().exactOptional(),
        reason: z.string().nullable().exactOptional(),
        repeat: RepeatInputModelSchema.exactOptional(),
        repeats: z.boolean().nullable().exactOptional(),
        startDate: z.iso.date().nullable().exactOptional(),
        startTime: z.int32().nullable().exactOptional(),
      }),
    )
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdAvailability: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceAvailabilityViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdAvailability: t.procedure
    .input(
      z.object({
        id: z.string(),
        fri: WeekDayInputModelSchema.exactOptional(),
        mon: WeekDayInputModelSchema.exactOptional(),
        sat: WeekDayInputModelSchema.exactOptional(),
        sun: WeekDayInputModelSchema.exactOptional(),
        thu: WeekDayInputModelSchema.exactOptional(),
        tue: WeekDayInputModelSchema.exactOptional(),
        wed: WeekDayInputModelSchema.exactOptional(),
      }),
    )
    .output(ResourceAvailabilityViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdBlock: t.procedure
    .input(
      z.object({
        id: z.string(),
        allDay: z.boolean().nullable().exactOptional(),
        endDate: z.iso.date().nullable().exactOptional(),
        endTime: z.int32().nullable().exactOptional(),
        reason: z.string().nullable().exactOptional(),
        repeat: RepeatInputModelSchema.exactOptional(),
        repeats: z.boolean().nullable().exactOptional(),
        startDate: z.iso.date().nullable().exactOptional(),
        startTime: z.int32().nullable().exactOptional(),
      }),
    )
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdBlocks: t.procedure
    .input(
      z.object({
        id: z.string(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(ResourceBlockListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddress: t.procedure
    .input(
      z.object({
        id: z.string(),
        googleEmailAddress: z.string(),
        googleAuthReturnUrl: z.string().exactOptional(),
      }),
    )
    .output(CalendarAuthViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddress: t.procedure
    .input(
      z.object({
        id: z.string(),
        outlookEmailAddress: z.string(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    )
    .output(CalendarAuthViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesIdDeleteimage: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdReassignAppointmentsResourceId: t.procedure
    .input(
      z.object({
        id: z.string(),
        resourceId: z.string(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        calendarId: z.string().exactOptional(),
      }),
    )
    .output(z.array(AppointmentViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdRecover: t.procedure
    .input(
      z.object({
        id: z.string(),
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ResourcesIdServices: t.procedure
    .input(z.object({ id: z.string(), body: z.array(z.string()) }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdServices: t.procedure
    .input(z.object({ id: z.string(), body: z.array(z.string()) }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ResourcesIdServices: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ResourcesIdUploadimage: t.procedure
    .input(
      z.object({
        id: z.string(),
        imageFileData: z.string().nullable().exactOptional(),
        imageFileName: z.string().nullable().exactOptional(),
      }),
    )
    .output(ResourceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Servicegroups: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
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
    .input(z.object({ id: z.int32() }))
    .output(ServiceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicegroupsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        description: z.string().nullable().exactOptional(),
        locationId: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        type: z.int32().nullable().exactOptional(),
      }),
    )
    .output(ServiceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicegroupsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ServiceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicegroupsIdRecover: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ServiceGroupViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1Services: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        serviceGroupId: z.int32().exactOptional(),
        deleted: z.boolean().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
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
    .input(z.object({ id: z.string() }))
    .output(ServiceAllocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesAllocationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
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
      }),
    )
    .output(ServiceAllocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesAllocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ServiceAllocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesBlockId: t.procedure
    .input(
      z.object({
        id: z.string(),
        endDate: z.iso.date().nullable().exactOptional(),
        endTime: z.int32().nullable().exactOptional(),
        reason: z.string().nullable().exactOptional(),
        repeat: RepeatUpdateModelSchema.exactOptional(),
        repeats: z.boolean().nullable().exactOptional(),
        startDate: z.iso.date().nullable().exactOptional(),
        startTime: z.int32().nullable().exactOptional(),
      }),
    )
    .output(ServiceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesBlockId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesBlocksId: t.procedure
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ id: z.string() }))
    .output(ServiceCalendarViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ServiceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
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
      }),
    )
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdAllocations: t.procedure
    .input(
      z.object({
        id: z.string(),
        locationId: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(ServiceAllocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdAllocations: t.procedure
    .input(
      z.object({
        id: z.string(),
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
      }),
    )
    .output(ServiceAllocationViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdAllocationsBulk: t.procedure
    .input(
      z.object({
        id: z.string(),
        serviceAllocations: z.array(ServiceAllocationInputModelSchema).nullable().exactOptional(),
      }),
    )
    .output(z.array(ServiceAllocationViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdAvailability: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ServiceAvailabilityViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesIdAvailability: t.procedure
    .input(
      z.object({
        id: z.string(),
        fri: WeekDayInputModelSchema.exactOptional(),
        mon: WeekDayInputModelSchema.exactOptional(),
        sat: WeekDayInputModelSchema.exactOptional(),
        sun: WeekDayInputModelSchema.exactOptional(),
        thu: WeekDayInputModelSchema.exactOptional(),
        tue: WeekDayInputModelSchema.exactOptional(),
        wed: WeekDayInputModelSchema.exactOptional(),
      }),
    )
    .output(ServiceAvailabilityViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdBlock: t.procedure
    .input(
      z.object({
        id: z.string(),
        endDate: z.iso.date().nullable().exactOptional(),
        endTime: z.int32().nullable().exactOptional(),
        locationId: z.string().nullable().exactOptional(),
        reason: z.string().nullable().exactOptional(),
        repeat: RepeatInputModelSchema.exactOptional(),
        repeats: z.boolean().exactOptional(),
        startDate: z.iso.date().nullable().exactOptional(),
        startTime: z.int32().nullable().exactOptional(),
      }),
    )
    .output(ServiceBlockViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdBlocks: t.procedure
    .input(
      z.object({
        id: z.string(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(ServiceBlockListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdCalendar: t.procedure
    .input(z.object({ id: z.string(), locationId: z.string().exactOptional() }))
    .output(ServiceCalendarViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSetupV1ServicesIdDeleteimage: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSetupV1ServicesIdRecover: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetupV1ServicesIdResources: t.procedure
    .input(
      z.object({
        id: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        googleAuthReturnUrl: z.string().exactOptional(),
        outlookAuthReturnUrl: z.string().exactOptional(),
      }),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetupV1ServicesIdUploadimage: t.procedure
    .input(
      z.object({
        id: z.string(),
        imageFileData: z.string().nullable().exactOptional(),
        imageFileName: z.string().nullable().exactOptional(),
      }),
    )
    .output(ServiceViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
