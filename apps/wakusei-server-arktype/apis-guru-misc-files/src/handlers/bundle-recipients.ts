import { os } from '@orpc/server'
import { type } from 'arktype'
import { BundleRecipientEntitySchema } from '../components'

export const getBundleRecipients = os
  .route({
    method: 'GET',
    path: '/bundle_recipients',
    tags: ['bundle_recipients'],
    summary: 'List Bundle Recipients',
    description: 'List Bundle Recipients',
    successDescription: 'A list of BundleRecipients objects.',
  })
  .input(
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      bundle_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(BundleRecipientEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBundleRecipients = os
  .route({
    method: 'POST',
    path: '/bundle_recipients',
    tags: ['bundle_recipients'],
    summary: 'Create Bundle Recipient',
    description: 'Create Bundle Recipient',
    successStatus: 201,
    successDescription: 'The BundleRecipients object.',
  })
  .output(BundleRecipientEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
