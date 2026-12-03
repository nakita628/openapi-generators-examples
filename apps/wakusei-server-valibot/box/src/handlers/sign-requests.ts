import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SignRequestCreateRequestSchema,
  SignRequestSchema,
  SignRequestsSchema,
} from '../components'

export const postSignRequestsSignRequestIdCancel = os
  .route({
    method: 'POST',
    path: '/sign_requests/{sign_request_id}/cancel',
    tags: ['Box Sign requests'],
    summary: 'Cancel Box Sign request',
    description: 'Cancels a sign request.',
    successDescription: 'Returns a Sign Request object.',
  })
  .input(
    v.object({
      sign_request_id: v.string(),
      reason: v.optional(
        v.pipe(
          v.string(),
          v.description('An optional reason for cancelling the sign request.'),
          v.metadata({ examples: ['Project cancelled'] }),
        ),
      ),
    }),
  )
  .output(SignRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignRequestsSignRequestIdResend = os
  .route({
    method: 'POST',
    path: '/sign_requests/{sign_request_id}/resend',
    tags: ['Box Sign requests'],
    summary: 'Resend Box Sign request',
    description: 'Resends a signature request email to all outstanding signers.',
    successStatus: 202,
    successDescription:
      'Returns an empty response when the API call was successful.\nThe email notifications will be sent asynchronously.',
  })
  .input(v.object({ sign_request_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSignRequestsSignRequestId = os
  .route({
    method: 'GET',
    path: '/sign_requests/{sign_request_id}',
    tags: ['Box Sign requests'],
    summary: 'Get Box Sign request by ID',
    description: 'Gets a sign request by ID.',
    successDescription: 'Returns a signature request.',
  })
  .input(v.object({ sign_request_id: v.string() }))
  .output(SignRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSignRequests = os
  .route({
    method: 'GET',
    path: '/sign_requests',
    tags: ['Box Sign requests'],
    summary: 'List Box Sign requests',
    description:
      'Gets signature requests created by a user. If the `sign_files` and/or\n`parent_folder` are deleted, the signature request will not return in the list.',
    successDescription: 'Returns a collection of sign requests.',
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
      senders: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      shared_requests: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
    tags: ['Box Sign requests'],
    summary: 'Create Box Sign request',
    description:
      'Creates a signature request. This involves preparing a document for signing and\nsending the signature request to signers.',
    successStatus: 201,
    successDescription: 'Returns a Box Sign request object.',
  })
  .input(SignRequestCreateRequestSchema)
  .output(SignRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
