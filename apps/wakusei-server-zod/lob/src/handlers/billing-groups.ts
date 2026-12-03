import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BgDescriptionSchema,
  BgIdSchema,
  BillingGroupEditableSchema,
  DateFilterSchema,
  NameSchema,
} from '../components'

export const getBillingGroupsBgId = os
  .route({
    method: 'GET',
    path: '/billing_groups/{bg_id}',
    tags: ['Billing Groups'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing billing_group. You need only supply the unique billing_group identifier that was returned upon billing_group creation.',
    successDescription: 'Returns a billing_group object.',
  })
  .input(z.object({ bg_id: BgIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingGroupsBgId = os
  .route({
    method: 'POST',
    path: '/billing_groups/{bg_id}',
    tags: ['Billing Groups'],
    summary: 'Update',
    description: 'Updates all editable attributes of the billing_group with the given id.',
    successDescription: 'Returns a billing group object',
  })
  .input(
    z.object({
      bg_id: BgIdSchema,
      description: BgDescriptionSchema.exactOptional(),
      name: NameSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroups = os
  .route({
    method: 'GET',
    path: '/billing_groups',
    tags: ['Billing Groups'],
    summary: 'List',
    description:
      'Returns a list of your billing_groups. The billing_groups are returned sorted by creation date, with the most recently created billing_groups appearing first.',
    successDescription: 'Returns a list of billing_groups.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      date_created: DateFilterSchema.exactOptional(),
      date_modified: DateFilterSchema.exactOptional(),
      sort_by: z
        .intersection(
          z.object({
            date_created: z.enum(['asc', 'desc']).exactOptional(),
            date_modified: z.enum(['asc', 'desc']).exactOptional(),
          }),
          z.union([z.any(), z.any()]),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingGroups = os
  .route({
    method: 'POST',
    path: '/billing_groups',
    tags: ['Billing Groups'],
    summary: 'Create',
    description: 'Creates a new billing_group with the provided properties.',
    successDescription: 'Returns a billing group object',
  })
  .input(BillingGroupEditableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
