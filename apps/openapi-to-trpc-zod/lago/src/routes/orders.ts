import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrderExecutionModeEnumSchema, OrderSchema, OrdersPaginatedSchema } from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrders: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        'status[]': z.array(z.enum(['created', 'executed', 'failed'])).exactOptional(),
        'order_type[]': z
          .array(z.enum(['subscription_creation', 'subscription_amendment', 'one_off']))
          .exactOptional(),
        'execution_mode[]': z.array(z.enum(['execute_in_lago', 'order_only'])).exactOptional(),
        'customer_id[]': z
          .array(z.uuid())
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        'number[]': z
          .array(z.string())
          .meta({ examples: [['OR-2026-0001', 'OR-2026-0002']] })
          .exactOptional(),
        'order_form_number[]': z
          .array(z.string())
          .meta({ examples: [['OF-2026-0001']] })
          .exactOptional(),
        'quote_number[]': z
          .array(z.string())
          .meta({ examples: [['QT-2026-0001']] })
          .exactOptional(),
        'owner_id[]': z
          .array(z.uuid())
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['OR-2026'] })
          .exactOptional(),
        executed_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00Z'] })
          .exactOptional(),
        executed_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59Z'] })
          .exactOptional(),
      }),
    )
    .output(OrdersPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersLagoIdExecute: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        order: z
          .object({
            execution_mode: OrderExecutionModeEnumSchema.meta({
              description:
                'How the order is carried out. It is only persisted when it differs from the mode already stored on the order, so restating the current mode never fails. Changing the mode of an order that has already been executed is rejected.',
            }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
