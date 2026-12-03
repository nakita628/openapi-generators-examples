import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(MessagingHostedNumberOrderSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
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
  .output(z.object({ data: MessagingHostedNumberOrderSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingHostedNumberOrdersId = os
  .route({
    method: 'GET',
    path: '/messaging_hosted_number_orders/{id}',
    tags: ['Messaging Hosted Number'],
    summary: 'Retrieve a messaging hosted number order',
    successDescription: 'Successful response with details about a messaging hosted number order.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: MessagingHostedNumberOrderSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingHostedNumberOrdersIdActionsFileUpload = os
  .route({
    method: 'POST',
    path: '/messaging_hosted_number_orders/{id}/actions/file_upload',
    tags: ['Messaging Hosted Number'],
    summary: 'Upload file required for a messaging hosted number order',
    successDescription: 'Successful response with details about a messaging hosted number order.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: MessagingHostedNumberOrderSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
