import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddressUpdateModelSchema,
  AppointmentInitialViewModelSchema,
  AppointmentListViewModelSchema,
  AppointmentNoShowModelSchema,
  AppointmentViewModelSchema,
  AvailabilityDayViewModelSchema,
  AvailabilityViewModelSchema,
  BookingFieldItemSchema,
  BookingFieldListViewModelSchema,
  ContactUpdateModelSchema,
  CountryViewModelSchema,
  CustomFieldDefinitionListViewModelSchema,
  CustomFieldInputModelSchema,
  CustomFieldUpdateModelSchema,
  CustomerInputModelSchema,
  CustomerListViewModelSchema,
  CustomerViewModelSchema,
  LocationListViewModelSchema,
  LocationViewModelSchema,
  ResourceGroupListViewModelSchema,
  ResourceGroupViewModelSchema,
  ResourceListViewModelSchema,
  ResourceServiceListViewModelSchema,
  ResourceViewModelSchema,
  ServiceAllocationListViewModelSchema,
  ServiceAllocationViewModelSchema,
  ServiceGroupListViewModelSchema,
  ServiceGroupViewModelSchema,
  ServiceListViewModelSchema,
  ServiceSortOrderSchema,
  ServiceViewModelSchema,
  ServicesScopeSchema,
  StateViewModelSchema,
  UnavailableTimeListViewModelSchema,
} from '../components'

const t = initTRPC.create()

export const consumerRouter = t.router({
  getConsumerV1Appointments: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        phone: z.string().exactOptional(),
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
  postConsumerV1Appointments: t.procedure
    .input(
      z.object({
        completeBooking: z.string().exactOptional(),
        appointmentBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
        bookedBy: z.string().nullable().exactOptional(),
        bookingWindowId: z.string().nullable().exactOptional(),
        calendarId: z.string().nullable().exactOptional(),
        customFields: CustomFieldInputModelSchema.exactOptional(),
        customerBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
        customerId: z.string().nullable().exactOptional(),
        customerMessage: z.string().nullable().exactOptional(),
        email: z.string().nullable().exactOptional(),
        endDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        groupSize: z.int32().nullable().exactOptional(),
        location: z.string().nullable().exactOptional(),
        locationId: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        notes: z.string().nullable().exactOptional(),
        phone: z.string().nullable().exactOptional(),
        phoneType: z.string().nullable().exactOptional(),
        resourceGroupId: z.string().nullable().exactOptional(),
        resourceId: z.string().nullable().exactOptional(),
        resourceIds: z.string().nullable().exactOptional(),
        serviceAllocationId: z.string().nullable().exactOptional(),
        serviceId: z.string().nullable().exactOptional(),
        startDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        timezoneName: z.string().nullable().exactOptional(),
        travelAppointmentId: z.string().nullable().exactOptional(),
        travelTimeMins: z.int32().exactOptional(),
      }),
    )
    .output(AppointmentInitialViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsBookingfields: t.procedure
    .input(z.object({ locationId: z.string().exactOptional() }))
    .output(BookingFieldListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsCustomfields: t.procedure
    .input(z.object({ locationId: z.string().exactOptional() }))
    .output(CustomFieldDefinitionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AppointmentViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumerV1AppointmentsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdBook: t.procedure
    .input(
      z.object({
        id: z.string(),
        appointmentBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
        customFields: CustomFieldInputModelSchema.exactOptional(),
        customerBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
        customerMessage: z.string().nullable().exactOptional(),
        email: z.string().nullable().exactOptional(),
        groupSize: z.int32().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        notes: z.string().nullable().exactOptional(),
        phone: z.string().nullable().exactOptional(),
        phoneExt: z.string().nullable().exactOptional(),
        phoneType: z.string().nullable().exactOptional(),
      }),
    )
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdCancel: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdConfirm: t.procedure
    .input(z.object({ id: z.int32(), undo: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdNoshow: t.procedure
    .input(z.object({ id: z.int32(), body: AppointmentNoShowModelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdReschedule: t.procedure
    .input(
      z.object({
        id: z.string(),
        endDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        resourceId: z.string().nullable().exactOptional(),
        resourceIds: z.string().nullable().exactOptional(),
        serviceId: z.string().nullable().exactOptional(),
        startDateTime: z.iso.datetime({ offset: true }).exactOptional(),
        travelAppointmentId: z.string().nullable().exactOptional(),
        travelTimeMins: z.int32().exactOptional(),
      }),
    )
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdReserve: t.procedure
    .input(
      z.object({
        id: z.string(),
        sendNotifications: z.boolean().exactOptional(),
        appointmentBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
        customFields: CustomFieldInputModelSchema.exactOptional(),
        customerBookingFields: z.array(BookingFieldItemSchema).nullable().exactOptional(),
        customerMessage: z.string().nullable().exactOptional(),
        email: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        notes: z.string().nullable().exactOptional(),
        phone: z.string().nullable().exactOptional(),
        phoneExt: z.string().nullable().exactOptional(),
        phoneType: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDate: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
        startTime: z.int32().exactOptional(),
        endTime: z.int32().exactOptional(),
        locationId: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        resourceGroupId: z.string().exactOptional(),
        resourceIds: z.string().exactOptional(),
        roundRobin: z.string().exactOptional(),
        duration: z.int32().exactOptional(),
        interval: z.int32().exactOptional(),
        timezoneName: z.string().exactOptional(),
        tzOffset: z.int32().exactOptional(),
        destination: z.string().exactOptional(),
        dayAvailabilityStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        dayAvailability: z.int32().exactOptional(),
        firstDayAvailable: z.boolean().exactOptional(),
      }),
    )
    .output(AvailabilityViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDateDays: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
        locationId: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        tzOffset: z.int32().exactOptional(),
      }),
    )
    .output(AvailabilityDayViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailable: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
        locationId: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        duration: z.int32().exactOptional(),
        tzOffset: z.int32().exactOptional(),
        skipTimePastUnavailability: z.boolean().exactOptional(),
      }),
    )
    .output(UnavailableTimeListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Customers: t.procedure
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
  postConsumerV1Customers: t.procedure
    .input(CustomerInputModelSchema)
    .output(CustomerViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersBookingfields: t.procedure
    .input(z.object({ locationId: z.string().exactOptional() }))
    .output(BookingFieldListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersCountries: t.procedure.output(z.array(CountryViewModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConsumerV1CustomersCustomfields: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        leadQuestions: z.boolean().exactOptional(),
      }),
    )
    .output(CustomFieldDefinitionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersStates: t.procedure
    .input(z.object({ country: z.string().exactOptional() }))
    .output(z.array(StateViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CustomerViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1CustomersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        address: AddressUpdateModelSchema.exactOptional(),
        contact: ContactUpdateModelSchema.exactOptional(),
        customFields: CustomFieldUpdateModelSchema.exactOptional(),
        email: z.string().nullable().exactOptional(),
        firstname: z.string().nullable().exactOptional(),
        lastname: z.string().nullable().exactOptional(),
        locationId: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        notificationType: z
          .string()
          .nullable()
          .meta({ description: '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS' })
          .exactOptional(),
        stripeCustomerId: z.string().nullable().exactOptional(),
        type: z.int32().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumerV1CustomersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConsumerV1Locations: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        nearestTo: z.string().exactOptional(),
        proximity: z.int32().exactOptional(),
        units: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        friendlyId: z.string().exactOptional(),
        regionId: z.string().exactOptional(),
        ignorePrimary: z.boolean().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(LocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1LocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Resourcegroups: t.procedure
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
  getConsumerV1ResourcegroupsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Resources: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        resourceGroupId: z.int32().exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        sortOrder: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ResourcesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ResourceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ResourcesIdServices: t.procedure
    .input(
      z.object({
        id: z.int32(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(ResourceServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Servicegroups: t.procedure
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
  getConsumerV1ServicegroupsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ServiceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Services: t.procedure
    .input(
      z.object({
        locationId: z.string().exactOptional(),
        serviceGroupId: z.int32().exactOptional(),
        defaultService: z.boolean().exactOptional(),
        allLocations: z.boolean().exactOptional(),
        scope: ServicesScopeSchema.exactOptional(),
        name: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        sortOrder: ServiceSortOrderSchema.exactOptional(),
        sortDescending: z.boolean().exactOptional(),
      }),
    )
    .output(ServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesAllocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ServiceAllocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ServiceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesIdAllocations: t.procedure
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
  getConsumerV1ServicesIdResources: t.procedure
    .input(
      z.object({
        id: z.string(),
        locationId: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
