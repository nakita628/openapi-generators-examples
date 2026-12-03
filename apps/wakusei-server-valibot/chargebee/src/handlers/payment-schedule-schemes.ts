import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaymentScheduleSchemeSchema } from '../components'

export const getPaymentScheduleSchemesPaymentScheduleSchemeId = os
  .route({
    method: 'GET',
    path: '/payment_schedule_schemes/{payment-schedule-scheme-id}',
    tags: ['payment_schedule_schemes'],
    summary: 'Retrieve a payment schedule scheme',
    description: 'This endpoint retrieves an existing payment schedule.\n',
  })
  .input(v.object({ 'payment-schedule-scheme-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        payment_schedule_scheme: v.pipe(
          PaymentScheduleSchemeSchema,
          v.description('Resource object representing payment_schedule_scheme\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              starts_with: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['scheme-id'], deprecated: false }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['1435054328'], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                payment_schedule_scheme: v.pipe(
                  PaymentScheduleSchemeSchema,
                  v.description('Resource object representing payment_schedule_scheme'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.pipe(
      v.object({
        payment_schedule_scheme: v.pipe(
          PaymentScheduleSchemeSchema,
          v.description('Resource object representing payment_schedule_scheme\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'payment-schedule-scheme-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        payment_schedule_scheme: v.pipe(
          PaymentScheduleSchemeSchema,
          v.description('Resource object representing payment_schedule_scheme\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
