import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateMessagingHostedNumberOrderRequestSchema,
  MessagingHostedNumberOrderSchema,
  PaginationMetaSchema,
} from '../components'

export const getMessagingHostedNumberOrders = os
  .route({
    method: 'GET',
    path: '/messaging_hosted_number_orders',
    tags: ['Messaging Hosted Number'],
    summary: 'List messaging hosted number orders',
    successDescription: 'Successful response with a list of messaging hosted number orders.',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(
    type({
      'data?': type(MessagingHostedNumberOrderSchema).array(),
      'meta?': PaginationMetaSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingHostedNumberOrders = os
  .route({
    method: 'POST',
    path: '/messaging_hosted_number_orders',
    tags: ['Messaging Hosted Number'],
    summary: 'Create a messaging hosted number order',
    successDescription: 'Successful response with details about a messaging hosted number order.',
  })
  .input(CreateMessagingHostedNumberOrderRequestSchema)
  .output(type({ 'data?': MessagingHostedNumberOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingHostedNumberOrdersId = os
  .route({
    method: 'GET',
    path: '/messaging_hosted_number_orders/{id}',
    tags: ['Messaging Hosted Number'],
    summary: 'Retrieve a messaging hosted number order',
    successDescription: 'Successful response with details about a messaging hosted number order.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': MessagingHostedNumberOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingHostedNumberOrdersIdActionsFileUpload = os
  .route({
    method: 'POST',
    path: '/messaging_hosted_number_orders/{id}/actions/file_upload',
    tags: ['Messaging Hosted Number'],
    summary: 'Upload file required for a messaging hosted number order',
    successDescription: 'Successful response with details about a messaging hosted number order.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': MessagingHostedNumberOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
