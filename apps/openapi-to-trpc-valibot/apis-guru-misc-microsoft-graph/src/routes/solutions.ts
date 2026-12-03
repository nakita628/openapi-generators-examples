import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['bookingBusinesses', 'bookingCurrencies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'bookingBusinesses', 'bookingCurrencies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphSolutionsRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutions: t.procedure
    .input(MicrosoftGraphSolutionsRootSchema)
    .output(MicrosoftGraphSolutionsRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinesses: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'appointments',
                'calendarView',
                'customers',
                'customQuestions',
                'services',
                'staffMembers',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphBookingBusinessCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinesses: t.procedure
    .input(MicrosoftGraphBookingBusinessSchema)
    .output(MicrosoftGraphBookingBusinessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'appointments',
                'calendarView',
                'customers',
                'customQuestions',
                'services',
                'staffMembers',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingBusinessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(v.object({ 'bookingBusiness-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(
      v.object({ 'bookingBusiness-id': v.string(), body: MicrosoftGraphBookingBusinessSchema }),
    )
    .output(MicrosoftGraphBookingBusinessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointments: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdAppointments: t.procedure
    .input(
      v.object({ 'bookingBusiness-id': v.string(), body: MicrosoftGraphBookingAppointmentSchema }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointmentsCount: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingAppointment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(v.object({ 'bookingBusiness-id': v.string(), 'bookingAppointment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingAppointment-id': v.string(),
        body: MicrosoftGraphBookingAppointmentSchema,
      }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentIdMicrosoftGraphCancel:
    t.procedure
      .input(
        v.object({
          'bookingBusiness-id': v.string(),
          'bookingAppointment-id': v.string(),
          cancellationMessage: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarView: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCalendarView: t.procedure
    .input(
      v.object({ 'bookingBusiness-id': v.string(), body: MicrosoftGraphBookingAppointmentSchema }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarViewCount: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingAppointment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(v.object({ 'bookingBusiness-id': v.string(), 'bookingAppointment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingAppointment-id': v.string(),
        body: MicrosoftGraphBookingAppointmentSchema,
      }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentIdMicrosoftGraphCancel:
    t.procedure
      .input(
        v.object({
          'bookingBusiness-id': v.string(),
          'bookingAppointment-id': v.string(),
          cancellationMessage: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestions: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'answerInputType',
                'answerInputType desc',
                'answerOptions',
                'answerOptions desc',
                'displayName',
                'displayName desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'answerInputType', 'answerOptions', 'displayName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingCustomQuestionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCustomQuestions: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        body: MicrosoftGraphBookingCustomQuestionSchema,
      }),
    )
    .output(MicrosoftGraphBookingCustomQuestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsCount: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingCustomQuestion-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'answerInputType', 'answerOptions', 'displayName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingCustomQuestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId:
    t.procedure
      .input(v.object({ 'bookingBusiness-id': v.string(), 'bookingCustomQuestion-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId:
    t.procedure
      .input(
        v.object({
          'bookingBusiness-id': v.string(),
          'bookingCustomQuestion-id': v.string(),
          body: MicrosoftGraphBookingCustomQuestionSchema,
        }),
      )
      .output(MicrosoftGraphBookingCustomQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomers: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingCustomerBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCustomers: t.procedure
    .input(
      v.object({ 'bookingBusiness-id': v.string(), body: MicrosoftGraphBookingCustomerBaseSchema }),
    )
    .output(MicrosoftGraphBookingCustomerBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomersCount: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingCustomerBase-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingCustomerBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(v.object({ 'bookingBusiness-id': v.string(), 'bookingCustomerBase-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingCustomerBase-id': v.string(),
        body: MicrosoftGraphBookingCustomerBaseSchema,
      }),
    )
    .output(MicrosoftGraphBookingCustomerBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphGetStaffAvailability: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        endDateTime: v.optional(MicrosoftGraphDateTimeTimeZoneSchema),
        staffIds: v.optional(v.array(v.string())),
        startDateTime: v.optional(MicrosoftGraphDateTimeTimeZoneSchema),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([MicrosoftGraphStaffAvailabilityItemSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphPublish: t.procedure
    .input(v.object({ 'bookingBusiness-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphUnpublish: t.procedure
    .input(v.object({ 'bookingBusiness-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServices: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingServiceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdServices: t.procedure
    .input(v.object({ 'bookingBusiness-id': v.string(), body: MicrosoftGraphBookingServiceSchema }))
    .output(MicrosoftGraphBookingServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServicesCount: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingService-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(v.object({ 'bookingBusiness-id': v.string(), 'bookingService-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingService-id': v.string(),
        body: MicrosoftGraphBookingServiceSchema,
      }),
    )
    .output(MicrosoftGraphBookingServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembers: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdStaffMembers: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        body: MicrosoftGraphBookingStaffMemberBaseSchema,
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembersCount: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingStaffMemberBase-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(v.object({ 'bookingBusiness-id': v.string(), 'bookingStaffMemberBase-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(
      v.object({
        'bookingBusiness-id': v.string(),
        'bookingStaffMemberBase-id': v.string(),
        body: MicrosoftGraphBookingStaffMemberBaseSchema,
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrencies: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(v.picklist(['id', 'id desc', 'symbol', 'symbol desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'symbol'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphBookingCurrencyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingCurrencies: t.procedure
    .input(MicrosoftGraphBookingCurrencySchema)
    .output(MicrosoftGraphBookingCurrencySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrenciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(
      v.object({
        'bookingCurrency-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'symbol'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphBookingCurrencySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(v.object({ 'bookingCurrency-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(
      v.object({ 'bookingCurrency-id': v.string(), body: MicrosoftGraphBookingCurrencySchema }),
    )
    .output(MicrosoftGraphBookingCurrencySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
