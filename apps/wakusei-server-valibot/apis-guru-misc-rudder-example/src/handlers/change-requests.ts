import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      changeRequestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Change request id'),
        v.metadata({ examples: [37] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('changeRequestDetails'), v.description('The id of the action')),
      data: v.object({ rules: v.array(ChangeRequestSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      changeRequestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Change request id'),
        v.metadata({ examples: [37] }),
      ),
      description: v.optional(v.pipe(v.string(), v.description('Change request description'))),
      name: v.optional(v.pipe(v.string(), v.description('Change request name'))),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('updateChangeRequest'), v.description('The id of the action')),
      data: v.object({ rules: v.array(ChangeRequestSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      changeRequestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Change request id'),
        v.metadata({ examples: [37] }),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('declineChangeRequest'), v.description('The id of the action')),
      data: v.object({ rules: v.array(ChangeRequestSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      changeRequestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Change request id'),
        v.metadata({ examples: [37] }),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['pending deployment', 'deployed']),
          v.description('New status of the change request'),
          v.metadata({ examples: ['deployed'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('acceptChangeRequest'), v.description('The id of the action')),
      data: v.object({ rules: v.array(ChangeRequestSchema) }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
