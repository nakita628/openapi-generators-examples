import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(DiscountGroupSchema), meta: PaginatedMetaSchema }))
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
  .output(z.object({ data: DiscountGroupSchema, meta: MetaSchema }))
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
  .input(z.object({ discount_group_id: z.string().regex(/^dsg_[a-z\d]{26}$/) }))
  .output(z.object({ data: DiscountGroupSchema, meta: MetaSchema }))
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
    z.object({
      discount_group_id: z.string().regex(/^dsg_[a-z\d]{26}$/),
      status: StatusSchema.exactOptional(),
      name: z
        .string()
        .min(1)
        .max(500)
        .meta({
          description:
            'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: DiscountGroupSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
