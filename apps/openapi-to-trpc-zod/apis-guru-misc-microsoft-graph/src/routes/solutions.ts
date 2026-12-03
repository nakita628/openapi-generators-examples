import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(z.enum(['bookingBusinesses', 'bookingCurrencies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'bookingBusinesses', 'bookingCurrencies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appointments',
              'calendarView',
              'customers',
              'customQuestions',
              'services',
              'staffMembers',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appointments',
              'calendarView',
              'customers',
              'customQuestions',
              'services',
              'staffMembers',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingBusinessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(z.object({ 'bookingBusiness-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessId: t.procedure
    .input(
      z.object({ 'bookingBusiness-id': z.string(), body: MicrosoftGraphBookingBusinessSchema }),
    )
    .output(MicrosoftGraphBookingBusinessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointments: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdAppointments: t.procedure
    .input(
      z.object({ 'bookingBusiness-id': z.string(), body: MicrosoftGraphBookingAppointmentSchema }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointmentsCount: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingAppointment-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(z.object({ 'bookingBusiness-id': z.string(), 'bookingAppointment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingAppointment-id': z.string(),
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
        z.object({
          'bookingBusiness-id': z.string(),
          'bookingAppointment-id': z.string(),
          cancellationMessage: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarView: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCalendarView: t.procedure
    .input(
      z.object({ 'bookingBusiness-id': z.string(), body: MicrosoftGraphBookingAppointmentSchema }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarViewCount: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingAppointment-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingAppointmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(z.object({ 'bookingBusiness-id': z.string(), 'bookingAppointment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingAppointment-id': z.string(),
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
        z.object({
          'bookingBusiness-id': z.string(),
          'bookingAppointment-id': z.string(),
          cancellationMessage: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestions: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'answerInputType',
              'answerInputType desc',
              'answerOptions',
              'answerOptions desc',
              'displayName',
              'displayName desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'answerInputType', 'answerOptions', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingCustomQuestionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCustomQuestions: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        body: MicrosoftGraphBookingCustomQuestionSchema,
      }),
    )
    .output(MicrosoftGraphBookingCustomQuestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsCount: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingCustomQuestion-id': z.string(),
        $select: z
          .array(z.enum(['id', 'answerInputType', 'answerOptions', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingCustomQuestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId:
    t.procedure
      .input(z.object({ 'bookingBusiness-id': z.string(), 'bookingCustomQuestion-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId:
    t.procedure
      .input(
        z.object({
          'bookingBusiness-id': z.string(),
          'bookingCustomQuestion-id': z.string(),
          body: MicrosoftGraphBookingCustomQuestionSchema,
        }),
      )
      .output(MicrosoftGraphBookingCustomQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomers: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingCustomerBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdCustomers: t.procedure
    .input(
      z.object({ 'bookingBusiness-id': z.string(), body: MicrosoftGraphBookingCustomerBaseSchema }),
    )
    .output(MicrosoftGraphBookingCustomerBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomersCount: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingCustomerBase-id': z.string(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingCustomerBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(z.object({ 'bookingBusiness-id': z.string(), 'bookingCustomerBase-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingCustomerBase-id': z.string(),
        body: MicrosoftGraphBookingCustomerBaseSchema,
      }),
    )
    .output(MicrosoftGraphBookingCustomerBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphGetStaffAvailability: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        endDateTime: MicrosoftGraphDateTimeTimeZoneSchema.exactOptional(),
        staffIds: z.array(z.string()).exactOptional(),
        startDateTime: MicrosoftGraphDateTimeTimeZoneSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphStaffAvailabilityItemSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphPublish: t.procedure
    .input(z.object({ 'bookingBusiness-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphUnpublish: t.procedure
    .input(z.object({ 'bookingBusiness-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServices: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingServiceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdServices: t.procedure
    .input(z.object({ 'bookingBusiness-id': z.string(), body: MicrosoftGraphBookingServiceSchema }))
    .output(MicrosoftGraphBookingServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServicesCount: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingService-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(z.object({ 'bookingBusiness-id': z.string(), 'bookingService-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingService-id': z.string(),
        body: MicrosoftGraphBookingServiceSchema,
      }),
    )
    .output(MicrosoftGraphBookingServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembers: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSolutionsBookingBusinessesBookingBusinessIdStaffMembers: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        body: MicrosoftGraphBookingStaffMemberBaseSchema,
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembersCount: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingStaffMemberBase-id': z.string(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(z.object({ 'bookingBusiness-id': z.string(), 'bookingStaffMemberBase-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId: t.procedure
    .input(
      z.object({
        'bookingBusiness-id': z.string(),
        'bookingStaffMemberBase-id': z.string(),
        body: MicrosoftGraphBookingStaffMemberBaseSchema,
      }),
    )
    .output(MicrosoftGraphBookingStaffMemberBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrencies: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'symbol', 'symbol desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'symbol']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(
      z.object({
        'bookingCurrency-id': z.string(),
        $select: z
          .array(z.enum(['id', 'symbol']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphBookingCurrencySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(z.object({ 'bookingCurrency-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSolutionsBookingCurrenciesBookingCurrencyId: t.procedure
    .input(
      z.object({ 'bookingCurrency-id': z.string(), body: MicrosoftGraphBookingCurrencySchema }),
    )
    .output(MicrosoftGraphBookingCurrencySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
