import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[status]': v.optional(v.string()),
      'filter[created_at][gt]': v.optional(v.string()),
      'filter[created_at][lt]': v.optional(v.string()),
      'filter[phone_numbers.phone_number]': v.optional(v.string()),
      'filter[customer_reference]': v.optional(v.string()),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(NumberReservationSchema), meta: PaginationMetaSchema })),
  )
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
  .output(v.partial(v.object({ data: NumberReservationSchema })))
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
  .input(v.object({ number_reservation_id: v.string() }))
  .output(v.partial(v.object({ data: NumberReservationSchema })))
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
  .input(v.object({ number_reservation_id: v.string() }))
  .output(v.partial(v.object({ data: NumberReservationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
