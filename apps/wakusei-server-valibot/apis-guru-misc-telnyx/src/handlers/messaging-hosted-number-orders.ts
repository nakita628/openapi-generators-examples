import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(MessagingHostedNumberOrderSchema), meta: PaginationMetaSchema }),
    ),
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
  .output(v.partial(v.object({ data: MessagingHostedNumberOrderSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagingHostedNumberOrdersId = os
  .route({
    method: 'GET',
    path: '/messaging_hosted_number_orders/{id}',
    tags: ['Messaging Hosted Number'],
    summary: 'Retrieve a messaging hosted number order',
    successDescription: 'Successful response with details about a messaging hosted number order.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: MessagingHostedNumberOrderSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagingHostedNumberOrdersIdActionsFileUpload = os
  .route({
    method: 'POST',
    path: '/messaging_hosted_number_orders/{id}/actions/file_upload',
    tags: ['Messaging Hosted Number'],
    summary: 'Upload file required for a messaging hosted number order',
    successDescription: 'Successful response with details about a messaging hosted number order.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: MessagingHostedNumberOrderSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
