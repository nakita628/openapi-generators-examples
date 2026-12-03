import { os } from '@orpc/server'
import { type } from 'arktype'
import { SenderIDSchema, SenderIdRequestSchema } from '../components'

export const getSenders = os
  .route({
    method: 'GET',
    path: '/senders',
    tags: ['Sender Identities API'],
    summary: 'Get all Sender Identities',
    description:
      '**This endpoint allows you to retrieve a list of all sender identities that have been created for your account.**',
  })
  .output(type({ 'result?': type(SenderIDSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSenders = os
  .route({
    method: 'POST',
    path: '/senders',
    tags: ['Sender Identities API'],
    summary: 'Create a Sender Identity',
    description:
      '**This endpoint allows you to create a new sender identity.**\n\nYou may create up to 100 unique sender identities.',
    successStatus: 201,
  })
  .input(
    type(SenderIdRequestSchema).and(
      type({
        'from?': type({ email: 'unknown' }),
        'reply_to?': type({ email: 'unknown' }),
        nickname: 'unknown',
        address: 'unknown',
        city: 'unknown',
        country: 'unknown',
      }),
    ),
  )
  .output(SenderIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSendersSenderId = os
  .route({
    method: 'GET',
    path: '/senders/{sender_id}',
    tags: ['Sender Identities API'],
    summary: 'View a Sender Identity',
    description: '**This endpoint allows you to retrieve a specific sender identity.**',
  })
  .input(
    type({
      sender_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SenderIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSendersSenderId = os
  .route({
    method: 'DELETE',
    path: '/senders/{sender_id}',
    tags: ['Sender Identities API'],
    summary: 'Delete a Sender Identity',
    description: '**This endoint allows you to delete one of your sender identities.**',
    successStatus: 204,
  })
  .input(
    type({
      sender_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSendersSenderId = os
  .route({
    method: 'PATCH',
    path: '/senders/{sender_id}',
    tags: ['Sender Identities API'],
    summary: 'Update a Sender Identity',
    description:
      '**This endpoint allows you to update a sender identity.**\n\nUpdates to `from.email` require re-verification.\n\nPartial updates are allowed, but fields that are marked as "required" in the POST (create) endpoint must not be nil if that field is included in the PATCH request.',
  })
  .input(
    type({
      sender_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'address?': type('string').describe('The physical address of the sender identity.'),
      'address_2?': type('string').describe('Additional sender identity address information.'),
      'city?': type('string').describe('The city of the sender identity.'),
      'country?': type('string').describe('The country of the sender identity.'),
      'from?': type({
        'email?': type('string').describe(
          'The email address from which your recipient will receive emails.',
        ),
        'name?': type('string').describe(
          'The name appended to the from email field. Typically your name or company name.',
        ),
      }),
      'nickname?': type('string').describe(
        'A nickname for the sender identity. Not used for sending.',
      ),
      'reply_to?': type({
        'email?': type('string').describe('The email address to which your recipient will reply.'),
        'name?': type('string').describe(
          'The name appended to the reply to email field. Typically your name or company name.',
        ),
      }),
      'state?': type('string').describe('The state of the sender identity.'),
      'zip?': type('string').describe('The zipcode of the sender identity.'),
    }),
  )
  .output(SenderIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendersSenderIdResendVerification = os
  .route({
    method: 'POST',
    path: '/senders/{sender_id}/resend_verification',
    tags: ['Sender Identities API'],
    summary: 'Resend Sender Identity Verification',
    description: '**This enpdoint allows you to resend a sender identity verification email.**',
    successStatus: 204,
  })
  .input(
    type({
      sender_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
