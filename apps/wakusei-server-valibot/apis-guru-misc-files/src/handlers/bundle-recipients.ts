import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      user_id: v.optional(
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
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
      bundle_id: v.pipe(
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
  .output(v.array(BundleRecipientEntitySchema))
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
