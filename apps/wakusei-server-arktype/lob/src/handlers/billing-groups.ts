import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ bg_id: BgIdSchema }))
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
  .input(type({ bg_id: BgIdSchema, 'description?': BgDescriptionSchema, 'name?': NameSchema }))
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_created?': DateFilterSchema,
      'date_modified?': DateFilterSchema,
      'sort_by?': type(
        type({ 'date_created?': "'asc' | 'desc'", 'date_modified?': "'asc' | 'desc'" }),
      ).and('unknown | unknown'),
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
