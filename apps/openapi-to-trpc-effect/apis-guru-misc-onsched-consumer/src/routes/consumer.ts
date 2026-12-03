import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          lastname: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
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
  postConsumerV1Appointments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completeBooking: Schema.optionalKey(Schema.String),
          appointmentBookingFields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(BookingFieldItemSchema)),
          ),
          bookedBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
          bookingWindowId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          calendarId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          customFields: Schema.optionalKey(CustomFieldInputModelSchema),
          customerBookingFields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(BookingFieldItemSchema)),
          ),
          customerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          customerMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          endDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          groupSize: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          location: Schema.optionalKey(Schema.NullOr(Schema.String)),
          locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
          phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
          phoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          resourceGroupId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          resourceIds: Schema.optionalKey(Schema.NullOr(Schema.String)),
          serviceAllocationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          startDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          timezoneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          travelAppointmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          travelTimeMins: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppointmentInitialViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsBookingfields: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(BookingFieldListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsCustomfields: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldDefinitionListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AppointmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppointmentViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumerV1AppointmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppointmentViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdBook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          appointmentBookingFields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(BookingFieldItemSchema)),
          ),
          customFields: Schema.optionalKey(CustomFieldInputModelSchema),
          customerBookingFields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(BookingFieldItemSchema)),
          ),
          customerMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupSize: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
          phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
          phoneExt: Schema.optionalKey(Schema.NullOr(Schema.String)),
          phoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppointmentViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppointmentViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdConfirm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          undo: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdNoshow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          body: AppointmentNoShowModelSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdReschedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          endDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          resourceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          resourceIds: Schema.optionalKey(Schema.NullOr(Schema.String)),
          serviceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          startDateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          travelAppointmentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          travelTimeMins: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppointmentViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1AppointmentsIdReserve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          sendNotifications: Schema.optionalKey(Schema.Boolean),
          appointmentBookingFields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(BookingFieldItemSchema)),
          ),
          customFields: Schema.optionalKey(CustomFieldInputModelSchema),
          customerBookingFields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(BookingFieldItemSchema)),
          ),
          customerMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
          phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
          phoneExt: Schema.optionalKey(Schema.NullOr(Schema.String)),
          phoneType: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          startTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          endTime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          locationId: Schema.optionalKey(Schema.String),
          resourceId: Schema.optionalKey(Schema.String),
          resourceGroupId: Schema.optionalKey(Schema.String),
          resourceIds: Schema.optionalKey(Schema.String),
          roundRobin: Schema.optionalKey(Schema.String),
          duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          timezoneName: Schema.optionalKey(Schema.String),
          tzOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          destination: Schema.optionalKey(Schema.String),
          dayAvailabilityStartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          dayAvailability: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          firstDayAvailable: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AvailabilityViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDateDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          locationId: Schema.optionalKey(Schema.String),
          resourceId: Schema.optionalKey(Schema.String),
          tzOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AvailabilityDayViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1AvailabilityServiceIdStartDateEndDateUnavailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          locationId: Schema.optionalKey(Schema.String),
          resourceId: Schema.optionalKey(Schema.String),
          duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tzOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          skipTimePastUnavailability: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnavailableTimeListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Customers: t.procedure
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
  postConsumerV1Customers: t.procedure
    .input(Schema.toStandardSchemaV1(CustomerInputModelSchema))
    .output(Schema.toStandardSchemaV1(CustomerViewModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersBookingfields: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(BookingFieldListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersCountries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CountryViewModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersCustomfields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          leadQuestions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldDefinitionListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersStates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(StateViewModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1CustomersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomerViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumerV1CustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          address: Schema.optionalKey(AddressUpdateModelSchema),
          contact: Schema.optionalKey(ContactUpdateModelSchema),
          customFields: Schema.optionalKey(CustomFieldUpdateModelSchema),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          firstname: Schema.optionalKey(Schema.NullOr(Schema.String)),
          lastname: Schema.optionalKey(Schema.NullOr(Schema.String)),
          locationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          notificationType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: '0 = default(Email), 1 = Email, 2 = SMS, 3 = Email and SMS',
            }),
          ),
          stripeCustomerId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumerV1CustomersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Locations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          nearestTo: Schema.optionalKey(Schema.String),
          proximity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          units: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
          friendlyId: Schema.optionalKey(Schema.String),
          regionId: Schema.optionalKey(Schema.String),
          ignorePrimary: Schema.optionalKey(Schema.Boolean),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1LocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LocationViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Resourcegroups: t.procedure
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
  getConsumerV1ResourcegroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceGroupViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Resources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          resourceGroupId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ResourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ResourceViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ResourcesIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceServiceListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Servicegroups: t.procedure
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
  getConsumerV1ServicegroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ServiceGroupViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1Services: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.optionalKey(Schema.String),
          serviceGroupId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          defaultService: Schema.optionalKey(Schema.Boolean),
          allLocations: Schema.optionalKey(Schema.Boolean),
          scope: Schema.optionalKey(ServicesScopeSchema),
          name: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sortOrder: Schema.optionalKey(ServiceSortOrderSchema),
          sortDescending: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesAllocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceAllocationViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ServiceViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumerV1ServicesIdAllocations: t.procedure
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
  getConsumerV1ServicesIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locationId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceListViewModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
