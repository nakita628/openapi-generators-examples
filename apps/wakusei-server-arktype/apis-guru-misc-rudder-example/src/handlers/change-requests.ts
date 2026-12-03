import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      changeRequestId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Change request id'),
    }),
  )
  .output(
    type({
      action: type("'changeRequestDetails'").describe('The id of the action'),
      data: type({ rules: type(ChangeRequestSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      changeRequestId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Change request id'),
      'description?': type('string').describe('Change request description'),
      'name?': type('string').describe('Change request name'),
    }),
  )
  .output(
    type({
      action: type("'updateChangeRequest'").describe('The id of the action'),
      data: type({ rules: type(ChangeRequestSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      changeRequestId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Change request id'),
    }),
  )
  .output(
    type({
      action: type("'declineChangeRequest'").describe('The id of the action'),
      data: type({ rules: type(ChangeRequestSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      changeRequestId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Change request id'),
      'status?': type("'pending deployment' | 'deployed'").describe(
        'New status of the change request',
      ),
    }),
  )
  .output(
    type({
      action: type("'acceptChangeRequest'").describe('The id of the action'),
      data: type({ rules: type(ChangeRequestSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
