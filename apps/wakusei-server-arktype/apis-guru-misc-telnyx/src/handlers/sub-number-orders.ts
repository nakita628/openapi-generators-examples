import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter[user_id]?': type('string.uuid'),
      'filter[order_request_id]?': type('string.uuid'),
      'filter[country_code]?': type('string'),
      'filter[phone_number_type]?': type('string'),
      'filter[phone_numbers_count]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(SubNumberOrderSchema).array(), 'meta?': PaginationMetaSchema }))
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
    type({
      sub_number_order_id: type('string'),
      'filter[include_phone_numbers]?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(type({ 'data?': SubNumberOrderSchema }))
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
    type({
      sub_number_order_id: type('string'),
      'regulatory_requirements?': type(UpdateRegulatoryRequirementSchema).array(),
    }),
  )
  .output(type({ 'data?': SubNumberOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
