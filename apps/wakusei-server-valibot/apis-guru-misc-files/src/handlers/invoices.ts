import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountLineItemEntitySchema } from '../components'

export const getInvoices = os
  .route({
    method: 'GET',
    path: '/invoices',
    tags: ['invoices'],
    summary: 'List Invoices',
    description: 'List Invoices',
    successDescription: 'A list of Invoices objects.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(AccountLineItemEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesId = os
  .route({
    method: 'GET',
    path: '/invoices/{id}',
    tags: ['invoices'],
    summary: 'Show Invoice',
    description: 'Show Invoice',
    successDescription: 'The Invoices object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(AccountLineItemEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
