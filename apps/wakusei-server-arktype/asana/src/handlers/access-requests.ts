import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccessRequestCreateRequestSchema,
  AccessRequestResponseSchema,
  EmptyResponseSchema,
} from '../components'

export const getAccessRequests = os
  .route({
    method: 'GET',
    path: '/access_requests',
    tags: ['Access requests'],
    summary: 'Get access requests',
    description:
      'Returns the pending access requests for a target object or a target object filtered by user.',
    successDescription: 'Successfully retrieved access requests.',
  })
  .input(
    type({
      target: type('string'),
      'user?': type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'approval_status' | 'message' | 'requester' | 'requester.name' | 'target'").array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': type(AccessRequestResponseSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccessRequests = os
  .route({
    method: 'POST',
    path: '/access_requests',
    tags: ['Access requests'],
    summary: 'Create an access request',
    description:
      'Submits a new access request for a private object. Currently supports projects and portfolios.',
    successStatus: 201,
    successDescription: 'Successfully created a new access request.',
  })
  .input(type({ 'data?': AccessRequestCreateRequestSchema }))
  .output(type({ 'data?': AccessRequestResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccessRequestsAccessRequestGidApprove = os
  .route({
    method: 'POST',
    path: '/access_requests/{access_request_gid}/approve',
    tags: ['Access requests'],
    summary: 'Approve an access request',
    description: 'Approves an access request for a target object.',
    successDescription: 'Successfully approved an access request.',
  })
  .input(type({ access_request_gid: type('string') }))
  .output(type({ 'data?': EmptyResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccessRequestsAccessRequestGidReject = os
  .route({
    method: 'POST',
    path: '/access_requests/{access_request_gid}/reject',
    tags: ['Access requests'],
    summary: 'Reject an access request',
    description: 'Rejects an access request for a target object.',
    successDescription: 'Successfully rejected an access request.',
  })
  .input(type({ access_request_gid: type('string') }))
  .output(type({ 'data?': EmptyResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
