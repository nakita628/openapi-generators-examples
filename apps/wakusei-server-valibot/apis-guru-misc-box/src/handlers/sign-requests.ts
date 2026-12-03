import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SignRequestCreateRequestSchema,
  SignRequestSchema,
  SignRequestsSchema,
} from '../components'

export const getSignRequests = os
  .route({
    method: 'GET',
    path: '/sign_requests',
    tags: ['Box Sign'],
    summary: 'List sign requests',
    description:
      'Gets sign requests created by a user. If the `sign_files` and/or\n`parent_folder` are deleted, the sign request will not return in the list.',
    successDescription: 'Returns a collection of sign requests',
  })
  .input(
    v.object({
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(SignRequestsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignRequests = os
  .route({
    method: 'POST',
    path: '/sign_requests',
    tags: ['Box Sign'],
    summary: 'Create sign request',
    description:
      'Creates a sign request. This involves preparing a document for signing and\nsending the sign request to signers.',
    successStatus: 201,
    successDescription: 'Returns a Sign Request object.',
  })
  .input(SignRequestCreateRequestSchema)
  .output(SignRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSignRequestsSignRequestId = os
  .route({
    method: 'GET',
    path: '/sign_requests/{sign_request_id}',
    tags: ['Box Sign'],
    summary: 'Get sign request by ID',
    description: 'Gets a sign request by ID.',
    successDescription: 'Returns a sign request',
  })
  .input(v.object({ sign_request_id: v.string() }))
  .output(SignRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignRequestsSignRequestIdCancel = os
  .route({
    method: 'POST',
    path: '/sign_requests/{sign_request_id}/cancel',
    tags: ['Box Sign'],
    summary: 'Cancel sign request',
    description: 'Cancels a sign request.',
    successDescription: 'Returns a Sign Request object.',
  })
  .input(v.object({ sign_request_id: v.string() }))
  .output(SignRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignRequestsSignRequestIdResend = os
  .route({
    method: 'POST',
    path: '/sign_requests/{sign_request_id}/resend',
    tags: ['Box Sign'],
    summary: 'Resend sign request',
    description: 'Resends a sign request email to all outstanding signers.',
    successStatus: 202,
    successDescription:
      'Returns an empty response when the API call was successful.\nThe email notifications will be sent asynchronously.',
  })
  .input(v.object({ sign_request_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
