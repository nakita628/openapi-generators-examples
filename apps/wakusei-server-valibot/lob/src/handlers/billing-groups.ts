import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ bg_id: BgIdSchema }))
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
    v.object({
      bg_id: BgIdSchema,
      description: v.optional(BgDescriptionSchema),
      name: v.optional(NameSchema),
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
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      date_created: v.optional(DateFilterSchema),
      date_modified: v.optional(DateFilterSchema),
      sort_by: v.optional(
        v.intersect([
          v.partial(
            v.object({
              date_created: v.picklist(['asc', 'desc']),
              date_modified: v.picklist(['asc', 'desc']),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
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
