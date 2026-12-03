import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaymentScheduleSchemeSchema } from '../components'

export const getPaymentScheduleSchemesPaymentScheduleSchemeId = os
  .route({
    method: 'GET',
    path: '/payment_schedule_schemes/{payment-schedule-scheme-id}',
    tags: ['payment_schedule_schemes'],
    summary: 'Retrieve a payment schedule scheme',
    description: 'This endpoint retrieves an existing payment schedule.\n',
  })
  .input(type({ 'payment-schedule-scheme-id': type('string') }))
  .output(
    type({
      payment_schedule_scheme: PaymentScheduleSchemeSchema.describe(
        'Resource object representing payment_schedule_scheme\n',
      ),
    }),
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'updated_at?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          payment_schedule_scheme: PaymentScheduleSchemeSchema.describe(
            'Resource object representing payment_schedule_scheme',
          ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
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
    type({
      payment_schedule_scheme: PaymentScheduleSchemeSchema.describe(
        'Resource object representing payment_schedule_scheme\n',
      ),
    }),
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
  .input(type({ 'payment-schedule-scheme-id': type('string') }))
  .output(
    type({
      payment_schedule_scheme: PaymentScheduleSchemeSchema.describe(
        'Resource object representing payment_schedule_scheme\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
