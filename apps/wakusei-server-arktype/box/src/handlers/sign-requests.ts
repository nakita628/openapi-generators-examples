import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      sign_request_id: type('string'),
      'reason?': type('string').describe('An optional reason for cancelling the sign request.'),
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
  .input(type({ sign_request_id: type('string') }))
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
  .input(type({ sign_request_id: type('string') }))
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
    type({
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'senders?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'shared_requests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
