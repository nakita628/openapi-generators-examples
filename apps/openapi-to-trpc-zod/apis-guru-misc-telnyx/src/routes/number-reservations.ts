import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateNumberReservationRequestSchema,
  NumberReservationSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const numberReservationsRouter = t.router({
  getNumberReservations: t.procedure
    .input(
      z.object({
        'filter[status]': z.string().exactOptional(),
        'filter[created_at][gt]': z.string().exactOptional(),
        'filter[created_at][lt]': z.string().exactOptional(),
        'filter[phone_numbers.phone_number]': z.string().exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NumberReservationSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberReservations: t.procedure
    .input(CreateNumberReservationRequestSchema)
    .output(z.object({ data: NumberReservationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberReservationsNumberReservationId: t.procedure
    .input(z.object({ number_reservation_id: z.string() }))
    .output(z.object({ data: NumberReservationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberReservationsNumberReservationIdActionsExtend: t.procedure
    .input(z.object({ number_reservation_id: z.string() }))
    .output(z.object({ data: NumberReservationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
