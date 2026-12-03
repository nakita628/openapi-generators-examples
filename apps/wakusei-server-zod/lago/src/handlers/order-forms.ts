import { os } from '@orpc/server'
import * as z from 'zod'
import {
  OrderExecutionModeEnumSchema,
  OrderFormSchema,
  OrderFormsPaginatedSchema,
} from '../components'

export const getOrderForms = os
  .route({
    method: 'GET',
    path: '/order_forms',
    tags: ['order_forms'],
    summary: 'List all order forms',
    description:
      'This endpoint is used to list all existing order forms.\nThis is a premium feature.',
    successDescription: 'Order forms',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      'status[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['generated', 'signed', 'expired', 'voided'])),
        )
        .exactOptional(),
      'customer_id[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
        .exactOptional(),
      'number[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['OF-2026-0001', 'OF-2026-0002']] })
        .exactOptional(),
      'quote_number[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['QT-2026-0001']] })
        .exactOptional(),
      'owner_id[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrderFormsLagoId = os
  .route({
    method: 'GET',
    path: '/order_forms/{lago_id}',
    tags: ['order_forms'],
    summary: 'Retrieve an order form',
    description: 'This endpoint retrieves a specific order form.\nThis is a premium feature.',
    successDescription: 'Order form',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(OrderFormSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrderFormsLagoIdMarkAsSigned = os
  .route({
    method: 'POST',
    path: '/order_forms/{lago_id}/mark_as_signed',
    tags: ['order_forms'],
    summary: 'Mark an order form as signed',
    description:
      "This endpoint records the customer's signature on an order form, and creates the order that carries the quoted deal out.\nOnly a `generated` order form can be signed, so a `422` is returned once the order form has been signed, has expired or has been voided.\nAn `execute_at` landing on or after the day the quoted deal stops being executable is rejected as well, so the order can never be scheduled past the term it bills.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.",
    successDescription: 'Order form marked as signed',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrderFormsLagoIdVoid = os
  .route({
    method: 'POST',
    path: '/order_forms/{lago_id}/void',
    tags: ['order_forms'],
    summary: 'Void an order form',
    description:
      'This endpoint voids an order form, with the `manual` reason, and cascades to the quote version it was generated from, which is voided with the `cascade_of_voided` reason.\nOnly a `generated` order form can be voided, so a `422` is returned once the order form has been signed, has expired or has already been voided.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
    successDescription: 'Order form voided',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(OrderFormSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
