import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DiscountGroupCreateSchema,
  DiscountGroupSchema,
  MetaSchema,
  PaginatedMetaSchema,
  StatusSchema,
} from '../components'

export const getDiscountGroups = os
  .route({
    method: 'GET',
    path: '/discount-groups',
    tags: ['Discount groups'],
    summary: 'List discount groups',
    description:
      'Returns a paginated list of discount groups. Use the query parameters to page through results.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': type('string'),
    }),
  )
  .output(type({ data: type(DiscountGroupSchema).array(), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDiscountGroups = os
  .route({
    method: 'POST',
    path: '/discount-groups',
    tags: ['Discount groups'],
    summary: 'Create a discount group',
    description:
      'Creates a new discount group.\n\nIf successful, your response includes a copy of the new discount group entity.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(DiscountGroupCreateSchema)
  .output(type({ data: DiscountGroupSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscountGroupsDiscountGroupId = os
  .route({
    method: 'GET',
    path: '/discount-groups/{discount_group_id}',
    tags: ['Discount groups'],
    summary: 'Get a discount group',
    description: 'Returns a discount group using its ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ discount_group_id: type('string').and(/^dsg_[a-z\d]{26}$/) }))
  .output(type({ data: DiscountGroupSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDiscountGroupsDiscountGroupId = os
  .route({
    method: 'PATCH',
    path: '/discount-groups/{discount_group_id}',
    tags: ['Discount groups'],
    summary: 'Update a discount group',
    description:
      'Updates a discount group using its ID.\n\nIf successful, your response includes a copy of the updated discount group entity.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      discount_group_id: type('string').and(/^dsg_[a-z\d]{26}$/),
      'status?': StatusSchema,
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
        ),
    }),
  )
  .output(type({ data: DiscountGroupSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
