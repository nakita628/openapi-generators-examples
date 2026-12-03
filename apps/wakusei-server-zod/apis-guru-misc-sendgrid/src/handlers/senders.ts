import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ result: z.array(SenderIDSchema).exactOptional() }))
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
    z
      .intersection(
        SenderIdRequestSchema,
        z
          .looseObject({
            from: z
              .looseObject({})
              .refine((val) => ['email'].every((key) => key in val))
              .exactOptional(),
            reply_to: z
              .looseObject({})
              .refine((val) => ['email'].every((key) => key in val))
              .exactOptional(),
          })
          .refine((val) => ['nickname', 'address', 'city', 'country'].every((key) => key in val)),
      )
      .meta({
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
    z.object({
      sender_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      sender_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({}))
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
    z.object({
      sender_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      address: z
        .string()
        .meta({ description: 'The physical address of the sender identity.' })
        .exactOptional(),
      address_2: z
        .string()
        .meta({ description: 'Additional sender identity address information.' })
        .exactOptional(),
      city: z.string().meta({ description: 'The city of the sender identity.' }).exactOptional(),
      country: z
        .string()
        .meta({ description: 'The country of the sender identity.' })
        .exactOptional(),
      from: z
        .object({
          email: z
            .string()
            .meta({
              description: 'The email address from which your recipient will receive emails.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'The name appended to the from email field. Typically your name or company name.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      nickname: z
        .string()
        .meta({ description: 'A nickname for the sender identity. Not used for sending.' })
        .exactOptional(),
      reply_to: z
        .object({
          email: z
            .string()
            .meta({ description: 'The email address to which your recipient will reply.' })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'The name appended to the reply to email field. Typically your name or company name.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      state: z.string().meta({ description: 'The state of the sender identity.' }).exactOptional(),
      zip: z.string().meta({ description: 'The zipcode of the sender identity.' }).exactOptional(),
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
    z.object({
      sender_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
