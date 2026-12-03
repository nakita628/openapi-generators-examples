import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'filter[status]': z.string().exactOptional(),
      'filter[created_at][gt]': z.string().exactOptional(),
      'filter[created_at][lt]': z.string().exactOptional(),
      'filter[phone_numbers.phone_number]': z.string().exactOptional(),
      'filter[customer_reference]': z.string().exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(NumberReservationSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
  .output(z.object({ data: NumberReservationSchema.exactOptional() }))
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
  .input(z.object({ number_reservation_id: z.string() }))
  .output(z.object({ data: NumberReservationSchema.exactOptional() }))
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
  .input(z.object({ number_reservation_id: z.string() }))
  .output(z.object({ data: NumberReservationSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
