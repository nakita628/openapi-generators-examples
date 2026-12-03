import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      sign_request_id: z.string(),
      reason: z
        .string()
        .meta({
          description: 'An optional reason for cancelling the sign request.',
          examples: ['Project cancelled'],
        })
        .exactOptional(),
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
  .input(z.object({ sign_request_id: z.string() }))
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
  .input(z.object({ sign_request_id: z.string() }))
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
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      senders: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      shared_requests: z.stringbool().default(false).exactOptional(),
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
