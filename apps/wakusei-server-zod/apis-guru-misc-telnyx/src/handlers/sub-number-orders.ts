import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  SubNumberOrderSchema,
  UpdateRegulatoryRequirementSchema,
} from '../components'

export const getSubNumberOrders = os
  .route({
    method: 'GET',
    path: '/sub_number_orders',
    tags: ['Number Orders'],
    summary: 'List sub number orders',
    description: 'Get a paginated list of sub number orders.',
    successDescription: 'Successful response with a list of sub number orders.',
  })
  .input(
    z.object({
      'filter[user_id]': z
        .uuid()
        .meta({ examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] })
        .exactOptional(),
      'filter[order_request_id]': z
        .uuid()
        .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'] })
        .exactOptional(),
      'filter[country_code]': z
        .string()
        .meta({ examples: ['US'] })
        .exactOptional(),
      'filter[phone_number_type]': z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
      'filter[phone_numbers_count]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(SubNumberOrderSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubNumberOrdersSubNumberOrderId = os
  .route({
    method: 'GET',
    path: '/sub_number_orders/{sub_number_order_id}',
    tags: ['Number Orders'],
    summary: 'Retrieve a sub number order',
    description: 'Get an existing sub number order.',
    successDescription: 'Successful response with details about a sub number order.',
  })
  .input(
    z.object({
      sub_number_order_id: z.string(),
      'filter[include_phone_numbers]': z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.object({ data: SubNumberOrderSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubNumberOrdersSubNumberOrderId = os
  .route({
    method: 'PATCH',
    path: '/sub_number_orders/{sub_number_order_id}',
    tags: ['Number Orders'],
    summary: 'Update a sub number order',
    description: 'Updates a sub number order.',
    successDescription: 'Successful response with details about a sub number order.',
  })
  .input(
    z.object({
      sub_number_order_id: z.string(),
      regulatory_requirements: z.array(UpdateRegulatoryRequirementSchema).exactOptional(),
    }),
  )
  .output(z.object({ data: SubNumberOrderSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
