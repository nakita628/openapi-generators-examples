import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateNumberReservationRequestSchema,
  NumberReservationSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const numberReservationsRouter = t.router({
  getNumberReservations: t.procedure
    .input(
      v.object({
        'filter[status]': v.optional(v.string()),
        'filter[created_at][gt]': v.optional(v.string()),
        'filter[created_at][lt]': v.optional(v.string()),
        'filter[phone_numbers.phone_number]': v.optional(v.string()),
        'filter[customer_reference]': v.optional(v.string()),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NumberReservationSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberReservations: t.procedure
    .input(CreateNumberReservationRequestSchema)
    .output(v.partial(v.object({ data: NumberReservationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberReservationsNumberReservationId: t.procedure
    .input(v.object({ number_reservation_id: v.string() }))
    .output(v.partial(v.object({ data: NumberReservationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberReservationsNumberReservationIdActionsExtend: t.procedure
    .input(v.object({ number_reservation_id: v.string() }))
    .output(v.partial(v.object({ data: NumberReservationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
