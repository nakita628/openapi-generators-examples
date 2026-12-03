import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphBookingAppointmentCollectionResponseSchema,
  MicrosoftGraphBookingAppointmentSchema,
  MicrosoftGraphBookingBusinessCollectionResponseSchema,
  MicrosoftGraphBookingBusinessSchema,
  MicrosoftGraphBookingCurrencyCollectionResponseSchema,
  MicrosoftGraphBookingCurrencySchema,
  MicrosoftGraphBookingCustomQuestionCollectionResponseSchema,
  MicrosoftGraphBookingCustomQuestionSchema,
  MicrosoftGraphBookingCustomerBaseCollectionResponseSchema,
  MicrosoftGraphBookingCustomerBaseSchema,
  MicrosoftGraphBookingServiceCollectionResponseSchema,
  MicrosoftGraphBookingServiceSchema,
  MicrosoftGraphBookingStaffMemberBaseCollectionResponseSchema,
  MicrosoftGraphBookingStaffMemberBaseSchema,
  MicrosoftGraphDateTimeTimeZoneSchema,
  MicrosoftGraphSolutionsRootSchema,
  MicrosoftGraphStaffAvailabilityItemSchema,
} from '../components'

const t = initTRPC.create()

export const solutionsRouter = t.router({
  getSolutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['bookingBusinesses', 'bookingCurrencies'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'bookingBusinesses', 'bookingCurrencies'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSolutionsRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutions: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSolutionsRootSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSolutionsRootSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinesses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'address',
                'address desc',
                'businessHours',
                'businessHours desc',
                'businessType',
                'businessType desc',
                'defaultCurrencyIso',
                'defaultCurrencyIso desc',
                'displayName',
                'displayName desc',
                'email',
                'email desc',
                'isPublished',
                'isPublished desc',
                'languageTag',
                'languageTag desc',
                'phone',
                'phone desc',
                'publicUrl',
                'publicUrl desc',
                'schedulingPolicy',
                'schedulingPolicy desc',
                'webSiteUrl',
                'webSiteUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'address',
                'businessHours',
                'businessType',
                'defaultCurrencyIso',
                'displayName',
                'email',
                'isPublished',
                'languageTag',
                'phone',
                'publicUrl',
                'schedulingPolicy',
                'webSiteUrl',
                'appointments',
                'calendarView',
                'customers',
                'customQuestions',
                'services',
                'staffMembers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appointments',
                'calendarView',
                'customers',
                'customQuestions',
                'services',
                'staffMembers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingBusinessCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinesses: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphBookingBusinessSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingBusinessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'address',
                'businessHours',
                'businessType',
                'defaultCurrencyIso',
                'displayName',
                'email',
                'isPublished',
                'languageTag',
                'phone',
                'publicUrl',
                'schedulingPolicy',
                'webSiteUrl',
                'appointments',
                'calendarView',
                'customers',
                'customQuestions',
                'services',
                'staffMembers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'appointments',
                'calendarView',
                'customers',
                'customQuestions',
                'services',
                'staffMembers',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingBusinessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'bookingBusiness-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          body: MicrosoftGraphBookingBusinessSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingBusinessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'additionalInformation',
                'additionalInformation desc',
                'anonymousJoinWebUrl',
                'anonymousJoinWebUrl desc',
                'customers',
                'customers desc',
                'customerTimeZone',
                'customerTimeZone desc',
                'duration',
                'duration desc',
                'endDateTime',
                'endDateTime desc',
                'filledAttendeesCount',
                'filledAttendeesCount desc',
                'isLocationOnline',
                'isLocationOnline desc',
                'joinWebUrl',
                'joinWebUrl desc',
                'maximumAttendeesCount',
                'maximumAttendeesCount desc',
                'optOutOfCustomerEmail',
                'optOutOfCustomerEmail desc',
                'postBuffer',
                'postBuffer desc',
                'preBuffer',
                'preBuffer desc',
                'price',
                'price desc',
                'priceType',
                'priceType desc',
                'reminders',
                'reminders desc',
                'selfServiceAppointmentId',
                'selfServiceAppointmentId desc',
                'serviceId',
                'serviceId desc',
                'serviceLocation',
                'serviceLocation desc',
                'serviceName',
                'serviceName desc',
                'serviceNotes',
                'serviceNotes desc',
                'smsNotificationsEnabled',
                'smsNotificationsEnabled desc',
                'staffMemberIds',
                'staffMemberIds desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'additionalInformation',
                'anonymousJoinWebUrl',
                'customers',
                'customerTimeZone',
                'duration',
                'endDateTime',
                'filledAttendeesCount',
                'isLocationOnline',
                'joinWebUrl',
                'maximumAttendeesCount',
                'optOutOfCustomerEmail',
                'postBuffer',
                'preBuffer',
                'price',
                'priceType',
                'reminders',
                'selfServiceAppointmentId',
                'serviceId',
                'serviceLocation',
                'serviceName',
                'serviceNotes',
                'smsNotificationsEnabled',
                'staffMemberIds',
                'startDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingAppointmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdAppointments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          body: MicrosoftGraphBookingAppointmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingAppointmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingAppointment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'additionalInformation',
                'anonymousJoinWebUrl',
                'customers',
                'customerTimeZone',
                'duration',
                'endDateTime',
                'filledAttendeesCount',
                'isLocationOnline',
                'joinWebUrl',
                'maximumAttendeesCount',
                'optOutOfCustomerEmail',
                'postBuffer',
                'preBuffer',
                'price',
                'priceType',
                'reminders',
                'selfServiceAppointmentId',
                'serviceId',
                'serviceLocation',
                'serviceName',
                'serviceNotes',
                'smsNotificationsEnabled',
                'staffMemberIds',
                'startDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingAppointmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingAppointment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingAppointment-id': Schema.String,
          body: MicrosoftGraphBookingAppointmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingAppointmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentIdMicrosoftGraphCancel:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'bookingBusiness-id': Schema.String,
            'bookingAppointment-id': Schema.String,
            cancellationMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarView: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'additionalInformation',
                'additionalInformation desc',
                'anonymousJoinWebUrl',
                'anonymousJoinWebUrl desc',
                'customers',
                'customers desc',
                'customerTimeZone',
                'customerTimeZone desc',
                'duration',
                'duration desc',
                'endDateTime',
                'endDateTime desc',
                'filledAttendeesCount',
                'filledAttendeesCount desc',
                'isLocationOnline',
                'isLocationOnline desc',
                'joinWebUrl',
                'joinWebUrl desc',
                'maximumAttendeesCount',
                'maximumAttendeesCount desc',
                'optOutOfCustomerEmail',
                'optOutOfCustomerEmail desc',
                'postBuffer',
                'postBuffer desc',
                'preBuffer',
                'preBuffer desc',
                'price',
                'price desc',
                'priceType',
                'priceType desc',
                'reminders',
                'reminders desc',
                'selfServiceAppointmentId',
                'selfServiceAppointmentId desc',
                'serviceId',
                'serviceId desc',
                'serviceLocation',
                'serviceLocation desc',
                'serviceName',
                'serviceName desc',
                'serviceNotes',
                'serviceNotes desc',
                'smsNotificationsEnabled',
                'smsNotificationsEnabled desc',
                'staffMemberIds',
                'staffMemberIds desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'additionalInformation',
                'anonymousJoinWebUrl',
                'customers',
                'customerTimeZone',
                'duration',
                'endDateTime',
                'filledAttendeesCount',
                'isLocationOnline',
                'joinWebUrl',
                'maximumAttendeesCount',
                'optOutOfCustomerEmail',
                'postBuffer',
                'preBuffer',
                'price',
                'priceType',
                'reminders',
                'selfServiceAppointmentId',
                'serviceId',
                'serviceLocation',
                'serviceName',
                'serviceNotes',
                'smsNotificationsEnabled',
                'staffMemberIds',
                'startDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingAppointmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCalendarView: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          body: MicrosoftGraphBookingAppointmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingAppointmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarViewCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingAppointment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'additionalInformation',
                'anonymousJoinWebUrl',
                'customers',
                'customerTimeZone',
                'duration',
                'endDateTime',
                'filledAttendeesCount',
                'isLocationOnline',
                'joinWebUrl',
                'maximumAttendeesCount',
                'optOutOfCustomerEmail',
                'postBuffer',
                'preBuffer',
                'price',
                'priceType',
                'reminders',
                'selfServiceAppointmentId',
                'serviceId',
                'serviceLocation',
                'serviceName',
                'serviceNotes',
                'smsNotificationsEnabled',
                'staffMemberIds',
                'startDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingAppointmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingAppointment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingAppointment-id': Schema.String,
          body: MicrosoftGraphBookingAppointmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingAppointmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentIdMicrosoftGraphCancel:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'bookingBusiness-id': Schema.String,
            'bookingAppointment-id': Schema.String,
            cancellationMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'answerInputType',
                'answerInputType desc',
                'answerOptions',
                'answerOptions desc',
                'displayName',
                'displayName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'answerInputType', 'answerOptions', 'displayName']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCustomQuestionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCustomQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          body: MicrosoftGraphBookingCustomQuestionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCustomQuestionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingCustomQuestion-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'answerInputType', 'answerOptions', 'displayName']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCustomQuestionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'bookingBusiness-id': Schema.String,
            'bookingCustomQuestion-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'bookingBusiness-id': Schema.String,
            'bookingCustomQuestion-id': Schema.String,
            body: MicrosoftGraphBookingCustomQuestionSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCustomQuestionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCustomerBaseCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          body: MicrosoftGraphBookingCustomerBaseSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCustomerBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingCustomerBase-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCustomerBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingCustomerBase-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingCustomerBase-id': Schema.String,
          body: MicrosoftGraphBookingCustomerBaseSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCustomerBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphGetStaffAvailability: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          endDateTime: Schema.optionalKey(MicrosoftGraphDateTimeTimeZoneSchema),
          staffIds: Schema.optionalKey(Schema.Array(Schema.String)),
          startDateTime: Schema.optionalKey(MicrosoftGraphDateTimeTimeZoneSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphStaffAvailabilityItemSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphPublish: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'bookingBusiness-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphUnpublish: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'bookingBusiness-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'additionalInformation',
                'additionalInformation desc',
                'customQuestions',
                'customQuestions desc',
                'defaultDuration',
                'defaultDuration desc',
                'defaultLocation',
                'defaultLocation desc',
                'defaultPrice',
                'defaultPrice desc',
                'defaultPriceType',
                'defaultPriceType desc',
                'defaultReminders',
                'defaultReminders desc',
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isAnonymousJoinEnabled',
                'isAnonymousJoinEnabled desc',
                'isHiddenFromCustomers',
                'isHiddenFromCustomers desc',
                'isLocationOnline',
                'isLocationOnline desc',
                'languageTag',
                'languageTag desc',
                'maximumAttendeesCount',
                'maximumAttendeesCount desc',
                'notes',
                'notes desc',
                'postBuffer',
                'postBuffer desc',
                'preBuffer',
                'preBuffer desc',
                'schedulingPolicy',
                'schedulingPolicy desc',
                'smsNotificationsEnabled',
                'smsNotificationsEnabled desc',
                'staffMemberIds',
                'staffMemberIds desc',
                'webUrl',
                'webUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'additionalInformation',
                'customQuestions',
                'defaultDuration',
                'defaultLocation',
                'defaultPrice',
                'defaultPriceType',
                'defaultReminders',
                'description',
                'displayName',
                'isAnonymousJoinEnabled',
                'isHiddenFromCustomers',
                'isLocationOnline',
                'languageTag',
                'maximumAttendeesCount',
                'notes',
                'postBuffer',
                'preBuffer',
                'schedulingPolicy',
                'smsNotificationsEnabled',
                'staffMemberIds',
                'webUrl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingServiceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          body: MicrosoftGraphBookingServiceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServicesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingService-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'additionalInformation',
                'customQuestions',
                'defaultDuration',
                'defaultLocation',
                'defaultPrice',
                'defaultPriceType',
                'defaultReminders',
                'description',
                'displayName',
                'isAnonymousJoinEnabled',
                'isHiddenFromCustomers',
                'isLocationOnline',
                'languageTag',
                'maximumAttendeesCount',
                'notes',
                'postBuffer',
                'preBuffer',
                'schedulingPolicy',
                'smsNotificationsEnabled',
                'staffMemberIds',
                'webUrl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'bookingBusiness-id': Schema.String, 'bookingService-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingService-id': Schema.String,
          body: MicrosoftGraphBookingServiceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingStaffMemberBaseCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdStaffMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          body: MicrosoftGraphBookingStaffMemberBaseSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingStaffMemberBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingStaffMemberBase-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingStaffMemberBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingStaffMemberBase-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingBusiness-id': Schema.String,
          'bookingStaffMemberBase-id': Schema.String,
          body: MicrosoftGraphBookingStaffMemberBaseSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingStaffMemberBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc', 'symbol', 'symbol desc'])).check(
              Schema.isUnique(),
            ),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'symbol'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCurrencyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingCurrencies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphBookingCurrencySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCurrencySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrenciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingCurrency-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'symbol'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCurrencySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'bookingCurrency-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bookingCurrency-id': Schema.String,
          body: MicrosoftGraphBookingCurrencySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphBookingCurrencySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
