import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
      bundle_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(BundleRecipientEntitySchema))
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
