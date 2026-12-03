import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[user_id]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] }),
        ),
      ),
      'filter[order_request_id]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'] }),
        ),
      ),
      'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
      'filter[phone_number_type]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['local'] })),
      ),
      'filter[phone_numbers_count]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(SubNumberOrderSchema), meta: PaginationMetaSchema })))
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
    v.object({
      sub_number_order_id: v.string(),
      'filter[include_phone_numbers]': v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: SubNumberOrderSchema })))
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
    v.object({
      sub_number_order_id: v.string(),
      regulatory_requirements: v.optional(v.array(UpdateRegulatoryRequirementSchema)),
    }),
  )
  .output(v.partial(v.object({ data: SubNumberOrderSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
