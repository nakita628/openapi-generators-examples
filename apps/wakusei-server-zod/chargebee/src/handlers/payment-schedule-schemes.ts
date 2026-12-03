import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentScheduleSchemeSchema } from '../components'

export const getPaymentScheduleSchemesPaymentScheduleSchemeId = os
  .route({
    method: 'GET',
    path: '/payment_schedule_schemes/{payment-schedule-scheme-id}',
    tags: ['payment_schedule_schemes'],
    summary: 'Retrieve a payment schedule scheme',
    description: 'This endpoint retrieves an existing payment schedule.\n',
  })
  .input(z.object({ 'payment-schedule-scheme-id': z.string() }))
  .output(
    z
      .object({
        payment_schedule_scheme: PaymentScheduleSchemeSchema.meta({
          description: 'Resource object representing payment_schedule_scheme\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentScheduleSchemes = os
  .route({
    method: 'GET',
    path: '/payment_schedule_schemes',
    tags: ['payment_schedule_schemes'],
    summary: 'List payment schedule schemes',
    description:
      'Returns a list of payment schedule schemes that match **all** the specified filter conditions. The list is sorted by `id` in descending order. Use `limit` and `offset` to paginate through the results.\n',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              starts_with: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['scheme-id'], deprecated: false }),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              after: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              before: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[\d{10},\d{10}\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1435054328'], deprecated: false }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                payment_schedule_scheme: PaymentScheduleSchemeSchema.meta({
                  description: 'Resource object representing payment_schedule_scheme',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentScheduleSchemes = os
  .route({
    method: 'POST',
    path: '/payment_schedule_schemes',
    tags: ['payment_schedule_schemes'],
    summary: 'Create a payment schedule scheme',
    description:
      'Creates a payment schedule scheme. After creating a payment schedule scheme, you can use it to generate payment schedules for multiple invoices.\n',
  })
  .output(
    z
      .object({
        payment_schedule_scheme: PaymentScheduleSchemeSchema.meta({
          description: 'Resource object representing payment_schedule_scheme\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentScheduleSchemesPaymentScheduleSchemeIdDelete = os
  .route({
    method: 'POST',
    path: '/payment_schedule_schemes/{payment-schedule-scheme-id}/delete',
    tags: ['payment_schedule_schemes'],
    summary: 'Delete a payment schedule scheme',
    description: 'This endpoint deletes a payment schedules created for an invoice.\n',
  })
  .input(z.object({ 'payment-schedule-scheme-id': z.string() }))
  .output(
    z
      .object({
        payment_schedule_scheme: PaymentScheduleSchemeSchema.meta({
          description: 'Resource object representing payment_schedule_scheme\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
