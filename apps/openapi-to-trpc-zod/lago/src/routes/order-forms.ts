import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OrderExecutionModeEnumSchema,
  OrderFormSchema,
  OrderFormsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const orderFormsRouter = t.router({
  getOrderForms: t.procedure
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
        'status[]': z.array(z.enum(['generated', 'signed', 'expired', 'voided'])).exactOptional(),
        'customer_id[]': z
          .array(z.uuid())
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        'number[]': z
          .array(z.string())
          .meta({ examples: [['OF-2026-0001', 'OF-2026-0002']] })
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
          .meta({ examples: ['OF-2026'] })
          .exactOptional(),
        created_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00Z'] })
          .exactOptional(),
        created_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59Z'] })
          .exactOptional(),
        expires_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00Z'] })
          .exactOptional(),
        expires_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59Z'] })
          .exactOptional(),
      }),
    )
    .output(OrderFormsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrderFormsLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(OrderFormSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrderFormsLagoIdMarkAsSigned: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        order_form: z
          .object({
            signed_document: z
              .string()
              .meta({
                description:
                  'The document signed by the customer, as a base64 data URI (`data:<content_type>;base64,<data>`). Accepted content types are `application/pdf`, `image/jpeg` and `image/png`, for a maximum of 10 MB. Once attached, it is exposed as `signed_document_url` on the order form.',
                examples: ['data:application/pdf;base64,JVBERi0xLjQKJcfs...'],
              })
              .exactOptional(),
            execution_mode: OrderExecutionModeEnumSchema.meta({
              description:
                'How the order created from the order form is carried out. It becomes mandatory as soon as `execute_at` is provided.',
            }).exactOptional(),
            execute_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The date and time in UTC (ISO 8601) when Lago executes the order created from the order form. It must be in the future, requires `execution_mode` to be set, and must fall strictly before the day the quoted deal stops being executable, otherwise signing is rejected with a `422`. When it is omitted, the order is created but not scheduled, and waits to be executed on demand.',
                examples: ['2026-07-01T00:00:00Z'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OrderFormSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrderFormsLagoIdVoid: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(OrderFormSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
