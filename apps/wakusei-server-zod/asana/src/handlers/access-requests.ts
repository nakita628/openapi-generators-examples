import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      target: z.string(),
      user: z.string().exactOptional(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['approval_status', 'message', 'requester', 'requester.name', 'target']),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(AccessRequestResponseSchema).exactOptional() }))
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
  .input(z.object({ data: AccessRequestCreateRequestSchema.exactOptional() }))
  .output(z.object({ data: AccessRequestResponseSchema.exactOptional() }))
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
  .input(z.object({ access_request_gid: z.string() }))
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
  .input(z.object({ access_request_gid: z.string() }))
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
