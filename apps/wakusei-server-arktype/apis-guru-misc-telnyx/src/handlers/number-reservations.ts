import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateNumberReservationRequestSchema,
  NumberReservationSchema,
  PaginationMetaSchema,
} from '../components'

export const getNumberReservations = os
  .route({
    method: 'GET',
    path: '/number_reservations',
    tags: ['Number Reservations'],
    summary: 'List number reservations',
    description: 'Gets a paginated list of phone number reservations.',
    successDescription: 'Successful response with a list of number reservations.',
  })
  .input(
    type({
      'filter[status]?': type('string'),
      'filter[created_at][gt]?': type('string'),
      'filter[created_at][lt]?': type('string'),
      'filter[phone_numbers.phone_number]?': type('string'),
      'filter[customer_reference]?': type('string'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'data?': type(NumberReservationSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNumberReservations = os
  .route({
    method: 'POST',
    path: '/number_reservations',
    tags: ['Number Reservations'],
    summary: 'Create a number reservation',
    description: 'Creates a Phone Number Reservation for multiple numbers.',
    successDescription: 'Successful response with details about a number reservation.',
  })
  .input(CreateNumberReservationRequestSchema)
  .output(type({ 'data?': NumberReservationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumberReservationsNumberReservationId = os
  .route({
    method: 'GET',
    path: '/number_reservations/{number_reservation_id}',
    tags: ['Number Reservations'],
    summary: 'Retrieve a number reservation',
    description: 'Gets a single phone number reservation.',
    successDescription: 'Successful response with details about a number reservation.',
  })
  .input(type({ number_reservation_id: type('string') }))
  .output(type({ 'data?': NumberReservationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNumberReservationsNumberReservationIdActionsExtend = os
  .route({
    method: 'POST',
    path: '/number_reservations/{number_reservation_id}/actions/extend',
    tags: ['Number Reservations'],
    summary: 'Extend a number reservation',
    description: 'Extends reservation expiry time on all phone numbers.',
    successDescription: 'Successful response with details about a number reservation.',
  })
  .input(type({ number_reservation_id: type('string') }))
  .output(type({ 'data?': NumberReservationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
