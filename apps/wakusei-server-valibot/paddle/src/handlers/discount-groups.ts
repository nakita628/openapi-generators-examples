import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
    }),
  )
  .output(v.object({ data: v.array(DiscountGroupSchema), meta: PaginatedMetaSchema }))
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
  .output(v.object({ data: DiscountGroupSchema, meta: MetaSchema }))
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
  .input(v.object({ discount_group_id: v.pipe(v.string(), v.regex(/^dsg_[a-z\d]{26}$/)) }))
  .output(v.object({ data: DiscountGroupSchema, meta: MetaSchema }))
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
    v.object({
      discount_group_id: v.pipe(v.string(), v.regex(/^dsg_[a-z\d]{26}$/)),
      status: v.optional(StatusSchema),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ data: DiscountGroupSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
