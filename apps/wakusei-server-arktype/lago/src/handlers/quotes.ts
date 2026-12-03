import { os } from '@orpc/server'
import { type } from 'arktype'
import { QuoteSchema, QuoteVersionsPaginatedSchema, QuotesPaginatedSchema } from '../components'

export const getQuotes = os
  .route({
    method: 'GET',
    path: '/quotes',
    tags: ['quotes'],
    summary: 'List all quotes',
    description:
      'This endpoint is used to list all existing quotes.\nQuotes are ordered by creation date, from the most recent to the oldest.\nThis is a premium feature.',
    successDescription: 'Quotes',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'draft' | 'approved' | 'voided'").array(),
      ),
      'order_type[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'subscription_creation' | 'subscription_amendment' | 'one_off'").array(),
      ),
      'number[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^QT-\d{4}-\d{4,}$/)).array(),
      ),
      'owner_id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'external_customer_id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(QuotesPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesLagoId = os
  .route({
    method: 'GET',
    path: '/quotes/{lago_id}',
    tags: ['quotes'],
    summary: 'Retrieve a quote',
    description:
      'This endpoint retrieves a specific quote, along with its owners and its current version.\nThis is a premium feature.',
    successDescription: 'Quote',
  })
  .input(type({ lago_id: type('string.uuid') }))
  .output(QuoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesLagoIdVersions = os
  .route({
    method: 'GET',
    path: '/quotes/{lago_id}/versions',
    tags: ['quotes'],
    summary: 'List all versions of a quote',
    description:
      'This endpoint is used to list all the versions of a specific quote, from the most recent to the oldest.\nThe `content` and `billing_items` of each version are omitted; retrieve a version to get them.\nThis is a premium feature.',
    successDescription: 'Quote versions',
  })
  .input(
    type({
      lago_id: type('string.uuid'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(QuoteVersionsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
