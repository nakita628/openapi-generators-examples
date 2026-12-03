import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          locationId: v.string(),
          email: v.string(),
          lastname: v.string(),
          phone: v.string(),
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
  postConsumerV1Appointments: t.procedure
    .input(
      v.partial(
        v.object({
          completeBooking: v.string(),
          appointmentBookingFields: v.nullable(v.array(BookingFieldItemSchema)),
          bookedBy: v.nullable(v.string()),
          bookingWindowId: v.nullable(v.string()),
          calendarId: v.nullable(v.string()),
          customFields: CustomFieldInputModelSchema,
          customerBookingFields: v.nullable(v.array(BookingFieldItemSchema)),
          customerId: v.nullable(v.string()),
          customerMessage: v.nullable(v.string()),
          email: v.nullable(v.string()),
          endDateTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          groupSize: v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          location: v.nullable(v.string()),
          locationId: v.nullable(v.string()),
          name: v.nullable(v.string()),
          notes: v.nullable(v.string()),
          phone: v.nullable(v.string()),
          phoneType: v.nullable(v.string()),
          resourceGroupId: v.nullable(v.string()),
          resourceId: v.nullable(v.string()),
          resourceIds: v.nullable(v.string()),
          serviceAllocationId: v.nullable(v.string()),
          serviceId: v.nullable(v.string()),
          startDateTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          timezoneName: v.nullable(v.string()),
          travelAppointmentId: v.nullable(v.string()),
          travelTimeMins: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(AppointmentInitialViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsBookingfields: t.procedure
    .input(v.partial(v.object({ locationId: v.string() })))
    .output(BookingFieldListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsCustomfields: t.procedure
    .input(v.partial(v.object({ locationId: v.string() })))
    .output(CustomFieldDefinitionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AppointmentViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumerV1AppointmentsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdBook: t.procedure
    .input(
      v.object({
        id: v.string(),
        appointmentBookingFields: v.optional(v.nullable(v.array(BookingFieldItemSchema))),
        customFields: v.optional(CustomFieldInputModelSchema),
        customerBookingFields: v.optional(v.nullable(v.array(BookingFieldItemSchema))),
        customerMessage: v.optional(v.nullable(v.string())),
        email: v.optional(v.nullable(v.string())),
        groupSize: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        name: v.optional(v.nullable(v.string())),
        notes: v.optional(v.nullable(v.string())),
        phone: v.optional(v.nullable(v.string())),
        phoneExt: v.optional(v.nullable(v.string())),
        phoneType: v.optional(v.nullable(v.string())),
      }),
    )
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdCancel: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdConfirm: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        undo: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdNoshow: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        body: AppointmentNoShowModelSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdReschedule: t.procedure
    .input(
      v.object({
        id: v.string(),
        endDateTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        resourceId: v.optional(v.nullable(v.string())),
        resourceIds: v.optional(v.nullable(v.string())),
        serviceId: v.optional(v.nullable(v.string())),
        startDateTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        travelAppointmentId: v.optional(v.nullable(v.string())),
        travelTimeMins: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(AppointmentViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdReserve: t.procedure
    .input(
      v.object({
        id: v.string(),
        sendNotifications: v.optional(v.boolean()),
        appointmentBookingFields: v.optional(v.nullable(v.array(BookingFieldItemSchema))),
        customFields: v.optional(CustomFieldInputModelSchema),
        customerBookingFields: v.optional(v.nullable(v.array(BookingFieldItemSchema))),
        customerMessage: v.optional(v.nullable(v.string())),
        email: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
        notes: v.optional(v.nullable(v.string())),
        phone: v.optional(v.nullable(v.string())),
        phoneExt: v.optional(v.nullable(v.string())),
        phoneType: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDate: t.procedure
    .input(
      v.object({
        serviceId: v.string(),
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
        startTime: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        endTime: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        locationId: v.optional(v.string()),
        resourceId: v.optional(v.string()),
        resourceGroupId: v.optional(v.string()),
        resourceIds: v.optional(v.string()),
        roundRobin: v.optional(v.string()),
        duration: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        interval: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        timezoneName: v.optional(v.string()),
        tzOffset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        destination: v.optional(v.string()),
        dayAvailabilityStartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        dayAvailability: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        firstDayAvailable: v.optional(v.boolean()),
      }),
    )
    .output(AvailabilityViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDateDays: t.procedure
    .input(
      v.object({
        serviceId: v.string(),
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
        locationId: v.optional(v.string()),
        resourceId: v.optional(v.string()),
        tzOffset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(AvailabilityDayViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailable: t.procedure
    .input(
      v.object({
        serviceId: v.string(),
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
        locationId: v.optional(v.string()),
        resourceId: v.optional(v.string()),
        duration: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        tzOffset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        skipTimePastUnavailability: v.optional(v.boolean()),
      }),
    )
    .output(UnavailableTimeListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Customers: t.procedure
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
  postConsumerV1Customers: t.procedure
    .input(CustomerInputModelSchema)
    .output(CustomerViewModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersBookingfields: t.procedure
    .input(v.partial(v.object({ locationId: v.string() })))
    .output(BookingFieldListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersCountries: t.procedure.output(v.array(CountryViewModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConsumerV1CustomersCustomfields: t.procedure
    .input(v.partial(v.object({ locationId: v.string(), leadQuestions: v.boolean() })))
    .output(CustomFieldDefinitionListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersStates: t.procedure
    .input(v.partial(v.object({ country: v.string() })))
    .output(v.array(StateViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CustomerViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1CustomersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        address: v.optional(AddressUpdateModelSchema),
        contact: v.optional(ContactUpdateModelSchema),
        customFields: v.optional(CustomFieldUpdateModelSchema),
        email: v.optional(v.nullable(v.string())),
        firstname: v.optional(v.nullable(v.string())),
        lastname: v.optional(v.nullable(v.string())),
        locationId: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
        notificationType: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS'),
          ),
        ),
        stripeCustomerId: v.optional(v.nullable(v.string())),
        type: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumerV1CustomersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConsumerV1Locations: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          nearestTo: v.string(),
          proximity: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          units: v.string(),
          serviceId: v.string(),
          friendlyId: v.string(),
          regionId: v.string(),
          ignorePrimary: v.boolean(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(LocationListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1LocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Resourcegroups: t.procedure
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
  getConsumerV1ResourcegroupsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Resources: t.procedure
    .input(
      v.partial(
        v.object({
          locationId: v.string(),
          resourceGroupId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          email: v.string(),
          name: v.string(),
          sortOrder: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ResourcesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ResourceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ResourcesIdServices: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ResourceServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Servicegroups: t.procedure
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
  getConsumerV1ServicegroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ServiceGroupViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Services: t.procedure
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
          defaultService: v.boolean(),
          allLocations: v.boolean(),
          scope: ServicesScopeSchema,
          name: v.string(),
          serviceId: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          sortOrder: ServiceSortOrderSchema,
          sortDescending: v.boolean(),
        }),
      ),
    )
    .output(ServiceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesAllocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ServiceAllocationViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ServiceViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesIdAllocations: t.procedure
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
  getConsumerV1ServicesIdResources: t.procedure
    .input(
      v.object({
        id: v.string(),
        locationId: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ResourceListViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
