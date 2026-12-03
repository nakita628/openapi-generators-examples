import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ result: v.array(SenderIDSchema) })))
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
    v.pipe(
      v.intersect([
        SenderIdRequestSchema,
        v.pipe(
          v.looseObject({
            from: v.optional(
              v.pipe(
                v.looseObject({}),
                v.check((input) => ['email'].every((key) => key in input)),
              ),
            ),
            reply_to: v.optional(
              v.pipe(
                v.looseObject({}),
                v.check((input) => ['email'].every((key) => key in input)),
              ),
            ),
          }),
          v.check((input) =>
            ['nickname', 'address', 'city', 'country'].every((key) => key in input),
          ),
        ),
      ]),
      v.metadata({
        examples: [
          {
            address: '123 Elm St.',
            address_2: 'Apt. 456',
            city: 'Denver',
            country: 'United States',
            from: { email: 'from@example.com', name: 'Example INC' },
            nickname: 'My Sender ID',
            reply_to: { email: 'replyto@example.com', name: 'Example INC' },
            state: 'Colorado',
            zip: '80202',
          },
        ],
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
    v.object({
      sender_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      sender_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({})))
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
    v.object({
      sender_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      address: v.optional(
        v.pipe(v.string(), v.description('The physical address of the sender identity.')),
      ),
      address_2: v.optional(
        v.pipe(v.string(), v.description('Additional sender identity address information.')),
      ),
      city: v.optional(v.pipe(v.string(), v.description('The city of the sender identity.'))),
      country: v.optional(v.pipe(v.string(), v.description('The country of the sender identity.'))),
      from: v.optional(
        v.partial(
          v.object({
            email: v.pipe(
              v.string(),
              v.description('The email address from which your recipient will receive emails.'),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'The name appended to the from email field. Typically your name or company name.',
              ),
            ),
          }),
        ),
      ),
      nickname: v.optional(
        v.pipe(
          v.string(),
          v.description('A nickname for the sender identity. Not used for sending.'),
        ),
      ),
      reply_to: v.optional(
        v.partial(
          v.object({
            email: v.pipe(
              v.string(),
              v.description('The email address to which your recipient will reply.'),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'The name appended to the reply to email field. Typically your name or company name.',
              ),
            ),
          }),
        ),
      ),
      state: v.optional(v.pipe(v.string(), v.description('The state of the sender identity.'))),
      zip: v.optional(v.pipe(v.string(), v.description('The zipcode of the sender identity.'))),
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
    v.object({
      sender_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
