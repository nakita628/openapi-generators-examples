import { os } from '@orpc/server'
import * as z from 'zod'
import { ChangeRequestSchema } from '../components'

export const getChangeRequestsChangeRequestId = os
  .route({
    method: 'GET',
    path: '/changeRequests/{changeRequestId}',
    tags: ['🧩 Change requests'],
    summary: 'Get a change request details',
    description: 'Get a change request details',
    successDescription: 'Change requests information',
  })
  .input(
    z.object({
      changeRequestId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Change request id', examples: [37] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('changeRequestDetails').meta({ description: 'The id of the action' }),
      data: z.object({ rules: z.array(ChangeRequestSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChangeRequestsChangeRequestId = os
  .route({
    method: 'POST',
    path: '/changeRequests/{changeRequestId}',
    tags: ['🧩 Change requests'],
    summary: 'Update a request details',
    description: 'Update a change request',
    successDescription: 'Change requests information',
  })
  .input(
    z.object({
      changeRequestId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Change request id', examples: [37] }),
      description: z.string().meta({ description: 'Change request description' }).exactOptional(),
      name: z.string().meta({ description: 'Change request name' }).exactOptional(),
    }),
  )
  .output(
    z.object({
      action: z.literal('updateChangeRequest').meta({ description: 'The id of the action' }),
      data: z.object({ rules: z.array(ChangeRequestSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChangeRequestsChangeRequestId = os
  .route({
    method: 'DELETE',
    path: '/changeRequests/{changeRequestId}',
    tags: ['🧩 Change requests'],
    summary: 'Decline a request details',
    description: 'Refuse a change request',
    successDescription: 'Change requests information',
  })
  .input(
    z.object({
      changeRequestId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Change request id', examples: [37] }),
    }),
  )
  .output(
    z.object({
      action: z.literal('declineChangeRequest').meta({ description: 'The id of the action' }),
      data: z.object({ rules: z.array(ChangeRequestSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChangeRequestsChangeRequestIdAccept = os
  .route({
    method: 'POST',
    path: '/changeRequests/{changeRequestId}/accept',
    tags: ['🧩 Change requests'],
    summary: 'Accept a request details',
    description: 'Accept a change request',
    successDescription: 'Change requests information',
  })
  .input(
    z.object({
      changeRequestId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Change request id', examples: [37] }),
      status: z
        .enum(['pending deployment', 'deployed'])
        .meta({ description: 'New status of the change request', examples: ['deployed'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      action: z.literal('acceptChangeRequest').meta({ description: 'The id of the action' }),
      data: z.object({ rules: z.array(ChangeRequestSchema) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
