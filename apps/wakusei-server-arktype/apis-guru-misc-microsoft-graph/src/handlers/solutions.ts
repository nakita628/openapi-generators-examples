import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphBookingBusinessSchema,
  MicrosoftGraphBookingCurrencySchema,
  MicrosoftGraphDateTimeTimeZoneSchema,
  MicrosoftGraphSolutionsRootSchema,
} from '../components'

export const getSolutions = os
  .route({
    method: 'GET',
    path: '/solutions',
    tags: ['solutions.solutionsRoot'],
    summary: 'Get solutions',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'bookingBusinesses' | 'bookingCurrencies'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'bookingBusinesses' | 'bookingCurrencies'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSolutions = os
  .route({
    method: 'PATCH',
    path: '/solutions',
    tags: ['solutions.solutionsRoot'],
    summary: 'Update solutions',
  })
  .input(MicrosoftGraphSolutionsRootSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinesses = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses',
    tags: ['solutions.bookingBusiness'],
    summary: 'List bookingBusinesses',
    description:
      'Get a collection of bookingBusiness objects that has been created for the tenant. This operation returns only the **id** and **displayName** of each Microsoft Bookings business in the collection. For performance considerations, it does not return other properties. You can get the other properties of a Bookings business by specifying its **id** in a GET operation.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'appointments' | 'calendarView' | 'customers' | 'customQuestions' | 'services' | 'staffMembers'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinesses = os
  .route({
    method: 'POST',
    path: '/solutions/bookingBusinesses',
    tags: ['solutions.bookingBusiness'],
    summary: 'Create bookingBusiness',
    description:
      'Create a new Microsoft Bookings business in a tenant. This is the first step in setting up a Bookings business where you must specify the business display name. You can include other information such as business address, web site address, and scheduling policy, or set that information later by updating the **bookingBusiness**.',
    successStatus: 201,
  })
  .input(MicrosoftGraphBookingBusinessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesCount = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessId = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Get bookingBusinesses from solutions',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'appointments' | 'calendarView' | 'customers' | 'customQuestions' | 'services' | 'staffMembers'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSolutionsBookingBusinessesBookingBusinessId = os
  .route({
    method: 'DELETE',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Delete navigation property bookingBusinesses for solutions',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'bookingBusiness-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSolutionsBookingBusinessesBookingBusinessId = os
  .route({
    method: 'PATCH',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Update the navigation property bookingBusinesses in solutions',
  })
  .input(type({ 'bookingBusiness-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdAppointments = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/appointments',
    tags: ['solutions.bookingBusiness'],
    summary: 'List appointments',
    description: 'Get a list of bookingAppointment objects for the specified bookingBusiness.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdAppointments = os
  .route({
    method: 'POST',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/appointments',
    tags: ['solutions.bookingBusiness'],
    summary: 'Create bookingAppointment',
    description: 'Create a new bookingAppointment for the specified bookingBusiness.',
    successStatus: 201,
  })
  .input(type({ 'bookingBusiness-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdAppointmentsCount = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/appointments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/appointments/{bookingAppointment-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Get appointments from solutions',
    description: 'All the appointments of this business. Read-only. Nullable.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      'bookingAppointment-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId = os
  .route({
    method: 'DELETE',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/appointments/{bookingAppointment-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Delete navigation property appointments for solutions',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'bookingBusiness-id': type('string'), 'bookingAppointment-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentId = os
  .route({
    method: 'PATCH',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/appointments/{bookingAppointment-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Update the navigation property appointments in solutions',
  })
  .input(type({ 'bookingBusiness-id': type('string'), 'bookingAppointment-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdAppointmentsBookingAppointmentIdMicrosoftGraphCancel =
  os
    .route({
      method: 'POST',
      path: '/solutions/bookingBusinesses/{bookingBusiness-id}/appointments/{bookingAppointment-id}/microsoft.graph.cancel',
      tags: ['solutions.Actions'],
      summary: 'Invoke action cancel',
      description:
        'Cancel the specified bookingAppointment in the specified bookingBusiness and send a message to the involved customer and staff members.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'bookingBusiness-id': type('string'),
        'bookingAppointment-id': type('string'),
        'cancellationMessage?': type('string | null'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdCalendarView = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/calendarView',
    tags: ['solutions.bookingBusiness'],
    summary: 'List business calendarView',
    description:
      'Get the collection of bookingAppointment objects for a bookingBusiness that occurs in the specified date range.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdCalendarView = os
  .route({
    method: 'POST',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/calendarView',
    tags: ['solutions.bookingBusiness'],
    summary: 'Create new navigation property to calendarView for solutions',
    successStatus: 201,
  })
  .input(type({ 'bookingBusiness-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdCalendarViewCount = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/calendarView/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/calendarView/{bookingAppointment-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Get calendarView from solutions',
    description:
      'The set of appointments of this business in a specified date range. Read-only. Nullable.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      'bookingAppointment-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId = os
  .route({
    method: 'DELETE',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/calendarView/{bookingAppointment-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Delete navigation property calendarView for solutions',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'bookingBusiness-id': type('string'), 'bookingAppointment-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentId = os
  .route({
    method: 'PATCH',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/calendarView/{bookingAppointment-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Update the navigation property calendarView in solutions',
  })
  .input(type({ 'bookingBusiness-id': type('string'), 'bookingAppointment-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdCalendarViewBookingAppointmentIdMicrosoftGraphCancel =
  os
    .route({
      method: 'POST',
      path: '/solutions/bookingBusinesses/{bookingBusiness-id}/calendarView/{bookingAppointment-id}/microsoft.graph.cancel',
      tags: ['solutions.Actions'],
      summary: 'Invoke action cancel',
      description:
        'Cancel the specified bookingAppointment in the specified bookingBusiness and send a message to the involved customer and staff members.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'bookingBusiness-id': type('string'),
        'bookingAppointment-id': type('string'),
        'cancellationMessage?': type('string | null'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdCustomQuestions = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions',
    tags: ['solutions.bookingBusiness'],
    summary: 'List customQuestions',
    description: 'Get the bookingCustomQuestion resources associated with a bookingBusiness.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'answerInputType' | 'answerInputType desc' | 'answerOptions' | 'answerOptions desc' | 'displayName' | 'displayName desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'answerInputType' | 'answerOptions' | 'displayName'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdCustomQuestions = os
  .route({
    method: 'POST',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions',
    tags: ['solutions.bookingBusiness'],
    summary: 'Create bookingCustomQuestion',
    description: 'Create a new bookingCustomQuestion object.',
    successStatus: 201,
  })
  .input(type({ 'bookingBusiness-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsCount = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId =
  os
    .route({
      method: 'GET',
      path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions/{bookingCustomQuestion-id}',
      tags: ['solutions.bookingBusiness'],
      summary: 'Get customQuestions from solutions',
      description: 'All the custom questions of this business. Read-only. Nullable.',
    })
    .input(
      type({
        'bookingBusiness-id': type('string'),
        'bookingCustomQuestion-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'id' | 'answerInputType' | 'answerOptions' | 'displayName'")
              .array()
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        '$expand?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId =
  os
    .route({
      method: 'DELETE',
      path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions/{bookingCustomQuestion-id}',
      tags: ['solutions.bookingBusiness'],
      summary: 'Delete navigation property customQuestions for solutions',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({ 'bookingBusiness-id': type('string'), 'bookingCustomQuestion-id': type('string') }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSolutionsBookingBusinessesBookingBusinessIdCustomQuestionsBookingCustomQuestionId =
  os
    .route({
      method: 'PATCH',
      path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customQuestions/{bookingCustomQuestion-id}',
      tags: ['solutions.bookingBusiness'],
      summary: 'Update the navigation property customQuestions in solutions',
    })
    .input(
      type({ 'bookingBusiness-id': type('string'), 'bookingCustomQuestion-id': type('string') }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdCustomers = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customers',
    tags: ['solutions.bookingBusiness'],
    summary: 'List customers',
    description: 'Get a list of bookingCustomer objects of a business.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'id desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdCustomers = os
  .route({
    method: 'POST',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customers',
    tags: ['solutions.bookingBusiness'],
    summary: 'Create bookingCustomer',
    description: 'Create a new bookingCustomer object.',
    successStatus: 201,
  })
  .input(type({ 'bookingBusiness-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdCustomersCount = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customers/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customers/{bookingCustomerBase-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Get customers from solutions',
    description: 'All the customers of this business. Read-only. Nullable.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      'bookingCustomerBase-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId = os
  .route({
    method: 'DELETE',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customers/{bookingCustomerBase-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Delete navigation property customers for solutions',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'bookingBusiness-id': type('string'), 'bookingCustomerBase-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSolutionsBookingBusinessesBookingBusinessIdCustomersBookingCustomerBaseId = os
  .route({
    method: 'PATCH',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/customers/{bookingCustomerBase-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Update the navigation property customers in solutions',
  })
  .input(type({ 'bookingBusiness-id': type('string'), 'bookingCustomerBase-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphGetStaffAvailability = os
  .route({
    method: 'POST',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/microsoft.graph.getStaffAvailability',
    tags: ['solutions.Actions'],
    summary: 'Invoke action getStaffAvailability',
    description:
      'Get the availability information of staff members of a Microsoft Bookings calendar.',
    successStatus: 201,
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      'endDateTime?': MicrosoftGraphDateTimeTimeZoneSchema,
      'staffIds?': type('string[]'),
      'startDateTime?': MicrosoftGraphDateTimeTimeZoneSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphPublish = os
  .route({
    method: 'POST',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/microsoft.graph.publish',
    tags: ['solutions.Actions'],
    summary: 'Invoke action publish',
    description:
      'Make the scheduling page of a business available to external customers. Set the **isPublished** property to `true`, and the **publicUrl** property to the URL of the scheduling page.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'bookingBusiness-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdMicrosoftGraphUnpublish = os
  .route({
    method: 'POST',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/microsoft.graph.unpublish',
    tags: ['solutions.Actions'],
    summary: 'Invoke action unpublish',
    description:
      'Make the scheduling page of this business not available to external customers. Set the **isPublished** property to `false`, and the **publicUrl** property to `null`.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'bookingBusiness-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdServices = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/services',
    tags: ['solutions.bookingBusiness'],
    summary: 'List services',
    description: 'Get a list of bookingService objects in the specified bookingBusiness.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdServices = os
  .route({
    method: 'POST',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/services',
    tags: ['solutions.bookingBusiness'],
    summary: 'Create bookingService',
    description: 'Create a new bookingService for the specified bookingBusiness.',
    successStatus: 201,
  })
  .input(type({ 'bookingBusiness-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdServicesCount = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/services/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/services/{bookingService-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Get services from solutions',
    description: 'All the services offered by this business. Read-only. Nullable.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      'bookingService-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId = os
  .route({
    method: 'DELETE',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/services/{bookingService-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Delete navigation property services for solutions',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'bookingBusiness-id': type('string'), 'bookingService-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSolutionsBookingBusinessesBookingBusinessIdServicesBookingServiceId = os
  .route({
    method: 'PATCH',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/services/{bookingService-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Update the navigation property services in solutions',
  })
  .input(type({ 'bookingBusiness-id': type('string'), 'bookingService-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdStaffMembers = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers',
    tags: ['solutions.bookingBusiness'],
    summary: 'List staffMembers',
    description: 'Get a list of bookingStaffMember objects in the specified bookingBusiness.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'id desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingBusinessesBookingBusinessIdStaffMembers = os
  .route({
    method: 'POST',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers',
    tags: ['solutions.bookingBusiness'],
    summary: 'Create bookingStaffMember',
    description: 'Create a new bookingStaffMember in the specified bookingBusiness.',
    successStatus: 201,
  })
  .input(type({ 'bookingBusiness-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdStaffMembersCount = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId = os
  .route({
    method: 'GET',
    path: '/solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers/{bookingStaffMemberBase-id}',
    tags: ['solutions.bookingBusiness'],
    summary: 'Get staffMembers from solutions',
    description:
      'All the staff members that provide services in this business. Read-only. Nullable.',
  })
  .input(
    type({
      'bookingBusiness-id': type('string'),
      'bookingStaffMemberBase-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId =
  os
    .route({
      method: 'DELETE',
      path: '/solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers/{bookingStaffMemberBase-id}',
      tags: ['solutions.bookingBusiness'],
      summary: 'Delete navigation property staffMembers for solutions',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({ 'bookingBusiness-id': type('string'), 'bookingStaffMemberBase-id': type('string') }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSolutionsBookingBusinessesBookingBusinessIdStaffMembersBookingStaffMemberBaseId =
  os
    .route({
      method: 'PATCH',
      path: '/solutions/bookingBusinesses/{bookingBusiness-id}/staffMembers/{bookingStaffMemberBase-id}',
      tags: ['solutions.bookingBusiness'],
      summary: 'Update the navigation property staffMembers in solutions',
    })
    .input(
      type({ 'bookingBusiness-id': type('string'), 'bookingStaffMemberBase-id': type('string') }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingCurrencies = os
  .route({
    method: 'GET',
    path: '/solutions/bookingCurrencies',
    tags: ['solutions.bookingCurrency'],
    summary: 'List bookingCurrencies',
    description:
      'Get a list of bookingCurrency objects available to a Microsoft Bookings business.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'id desc' | 'symbol' | 'symbol desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'symbol'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSolutionsBookingCurrencies = os
  .route({
    method: 'POST',
    path: '/solutions/bookingCurrencies',
    tags: ['solutions.bookingCurrency'],
    summary: 'Create new navigation property to bookingCurrencies for solutions',
    successStatus: 201,
  })
  .input(MicrosoftGraphBookingCurrencySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingCurrenciesCount = os
  .route({
    method: 'GET',
    path: '/solutions/bookingCurrencies/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSolutionsBookingCurrenciesBookingCurrencyId = os
  .route({
    method: 'GET',
    path: '/solutions/bookingCurrencies/{bookingCurrency-id}',
    tags: ['solutions.bookingCurrency'],
    summary: 'Get bookingCurrencies from solutions',
  })
  .input(
    type({
      'bookingCurrency-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'symbol'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSolutionsBookingCurrenciesBookingCurrencyId = os
  .route({
    method: 'DELETE',
    path: '/solutions/bookingCurrencies/{bookingCurrency-id}',
    tags: ['solutions.bookingCurrency'],
    summary: 'Delete navigation property bookingCurrencies for solutions',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'bookingCurrency-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSolutionsBookingCurrenciesBookingCurrencyId = os
  .route({
    method: 'PATCH',
    path: '/solutions/bookingCurrencies/{bookingCurrency-id}',
    tags: ['solutions.bookingCurrency'],
    summary: 'Update the navigation property bookingCurrencies in solutions',
  })
  .input(type({ 'bookingCurrency-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
