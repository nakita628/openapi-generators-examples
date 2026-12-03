import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      target: v.string(),
      user: v.optional(v.string()),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['approval_status', 'message', 'requester', 'requester.name', 'target']),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(AccessRequestResponseSchema) })))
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
  .input(v.partial(v.object({ data: AccessRequestCreateRequestSchema })))
  .output(v.partial(v.object({ data: AccessRequestResponseSchema })))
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
  .input(v.object({ access_request_gid: v.string() }))
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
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
  .input(v.object({ access_request_gid: v.string() }))
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
