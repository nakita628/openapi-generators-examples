import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BlocksResponseSchema,
  BounceResponseSchema,
  InvalidEmailSchema,
  SpamReportsResponseSchema,
} from '../components'

export const getSuppressionBlocks = os
  .route({
    method: 'GET',
    path: '/suppression/blocks',
    tags: ['Blocks API'],
    summary: 'Retrieve all blocks',
    description:
      '**This endpoint allows you to retrieve all email addresses that are currently on your blocks list.**',
  })
  .input(
    z.object({
      start_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(BlocksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionBlocks = os
  .route({
    method: 'DELETE',
    path: '/suppression/blocks',
    tags: ['Blocks API'],
    summary: 'Delete blocks',
    description:
      '**This endpoint allows you to delete all email addresses on your blocks list.**\n\nThere are two options for deleting blocked emails: \n\n1. You can delete all blocked emails by setting `delete_all` to `true` in the request body. \n2. You can delete a selection of blocked emails by specifying the email addresses in the `emails` array of the request body.',
    successStatus: 204,
  })
  .input(
    z
      .object({
        delete_all: z
          .boolean()
          .meta({ description: 'Indicates if you want to delete all blocked email addresses.' })
          .exactOptional(),
        emails: z
          .array(z.string())
          .meta({ description: 'The specific blocked email addresses that you want to delete.' })
          .exactOptional(),
      })
      .meta({
        examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
      }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionBlocksEmail = os
  .route({
    method: 'GET',
    path: '/suppression/blocks/{email}',
    tags: ['Blocks API'],
    summary: 'Retrieve a specific block',
    description:
      '**This endpoint allows you to retrieve a specific email address from your blocks list.**',
  })
  .input(z.object({ email: z.email() }))
  .output(BlocksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionBlocksEmail = os
  .route({
    method: 'DELETE',
    path: '/suppression/blocks/{email}',
    tags: ['Blocks API'],
    summary: 'Delete a specific block',
    description:
      '**This endpoint allows you to delete a specific email address from your blocks list.**',
    successStatus: 204,
  })
  .input(z.object({ email: z.email() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionBounces = os
  .route({
    method: 'GET',
    path: '/suppression/bounces',
    tags: ['Bounces API'],
    summary: 'Retrieve all bounces',
    description: '**This endpoint allows you to retrieve all of your bounces.**',
  })
  .input(
    z.object({
      start_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(BounceResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionBounces = os
  .route({
    method: 'DELETE',
    path: '/suppression/bounces',
    tags: ['Bounces API'],
    summary: 'Delete bounces',
    description:
      '**This endpoint allows you to delete all emails on your bounces list.**\n\nThere are two options for deleting bounced emails: \n\n1. You can delete all bounced emails by setting `delete_all` to `true` in the request body. \n2. You can delete a selection of bounced emails by specifying the email addresses in the `emails` array of the request body.',
    successStatus: 204,
  })
  .input(
    z
      .object({
        delete_all: z
          .boolean()
          .meta({
            description:
              'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
          })
          .exactOptional(),
        emails: z
          .array(z.string())
          .meta({
            description:
              'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
          })
          .exactOptional(),
      })
      .meta({
        examples: [{ delete_all: false, emails: ['example@example.com', 'example2@example.com'] }],
      }),
  )
  .output(z.any().nullable())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionBouncesEmail = os
  .route({
    method: 'GET',
    path: '/suppression/bounces/{email}',
    tags: ['Bounces API'],
    summary: 'Retrieve a Bounce',
    description: '**This endpoint allows you to retrieve a specific bounce by email address.**',
  })
  .input(z.object({ email: z.string() }))
  .output(z.array(BounceResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionBouncesEmail = os
  .route({
    method: 'DELETE',
    path: '/suppression/bounces/{email}',
    tags: ['Bounces API'],
    summary: 'Delete a bounce',
    description: '**This endpoint allows you to remove an email address from your bounce list.**',
    successStatus: 204,
  })
  .input(z.object({ email: z.string(), email_address: z.email() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionInvalidEmails = os
  .route({
    method: 'GET',
    path: '/suppression/invalid_emails',
    tags: ['Invalid Emails API'],
    summary: 'Retrieve all invalid emails',
    description: '**This endpoint allows you to retrieve a list of all invalid email addresses.**',
  })
  .input(
    z.object({
      start_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(InvalidEmailSchema).meta({ description: 'The list of invalid email addresses.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionInvalidEmails = os
  .route({
    method: 'DELETE',
    path: '/suppression/invalid_emails',
    tags: ['Invalid Emails API'],
    summary: 'Delete invalid emails',
    description:
      '**This endpoint allows you to remove email addresses from your invalid email address list.**\n\nThere are two options for deleting invalid email addresses: \n\n1) You can delete all invalid email addresses by setting `delete_all` to true in the request body.\n2) You can delete some invalid email addresses by specifying certain addresses in an array in the request body.',
    successStatus: 204,
  })
  .input(
    z
      .object({
        delete_all: z
          .boolean()
          .meta({
            description:
              'Indicates if you want to remove all email address from the invalid emails list.',
          })
          .exactOptional(),
        emails: z
          .array(z.email())
          .meta({ description: 'The list of specific email addresses that you want to remove.' })
          .exactOptional(),
      })
      .meta({
        examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
      }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionInvalidEmailsEmail = os
  .route({
    method: 'GET',
    path: '/suppression/invalid_emails/{email}',
    tags: ['Invalid Emails API'],
    summary: 'Retrieve a specific invalid email',
    description: '**This endpoint allows you to retrieve a specific invalid email addresses.**',
  })
  .input(z.object({ email: z.string() }))
  .output(
    z.array(InvalidEmailSchema).min(0).max(1).meta({ description: 'A specific invalid email.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionInvalidEmailsEmail = os
  .route({
    method: 'DELETE',
    path: '/suppression/invalid_emails/{email}',
    tags: ['Invalid Emails API'],
    summary: 'Delete a specific invalid email',
    description:
      '**This endpoint allows you to remove a specific email address from the invalid email address list.**',
    successStatus: 204,
  })
  .input(z.object({ email: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionSpamReports = os
  .route({
    method: 'GET',
    path: '/suppression/spam_reports',
    tags: ['Spam Reports API'],
    summary: 'Retrieve all spam reports',
    description: '**This endpoint allows you to retrieve all spam reports.**',
  })
  .input(
    z.object({
      start_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(SpamReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionSpamReports = os
  .route({
    method: 'DELETE',
    path: '/suppression/spam_reports',
    tags: ['Spam Reports API'],
    summary: 'Delete spam reports',
    description:
      '**This endpoint allows you to delete your spam reports.**\n\nDeleting a spam report will remove the suppression, meaning email will once again be sent to the previously suppressed address. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.\n\nThere are two options for deleting spam reports: \n\n1. You can delete all spam reports by setting the `delete_all` field to `true` in the request body.\n2. You can delete a list of select spam reports by specifying the email addresses in the `emails` array of the request body.',
    successStatus: 204,
  })
  .input(
    z
      .object({
        delete_all: z
          .boolean()
          .meta({
            description:
              'Indicates if you want to delete all email addresses on the spam report list.',
          })
          .exactOptional(),
        emails: z
          .array(z.string())
          .meta({
            description:
              'A list of specific email addresses that you want to remove from the spam report list.',
          })
          .exactOptional(),
      })
      .meta({
        examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
      }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionSpamReportsEmail = os
  .route({
    method: 'GET',
    path: '/suppression/spam_reports/{email}',
    tags: ['Spam Reports API'],
    summary: 'Retrieve a specific spam report',
    description:
      '**This endpoint allows you to retrieve a specific spam report by email address.**',
  })
  .input(z.object({ email: z.email() }))
  .output(SpamReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSuppressionSpamReportsEmail = os
  .route({
    method: 'DELETE',
    path: '/suppression/spam_reports/{email}',
    tags: ['Spam Reports API'],
    summary: 'Delete a specific spam report',
    description:
      '**This endpoint allows you to delete a specific spam report by email address.**\n\nDeleting a spam report will remove the suppression, meaning email will once again be sent to the previously suppressed address. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
    successStatus: 204,
  })
  .input(z.object({ email: z.email() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionUnsubscribes = os
  .route({
    method: 'GET',
    path: '/suppression/unsubscribes',
    tags: ['Suppressions - Global Suppressions'],
    summary: 'Retrieve all global suppressions',
    description:
      '**This endpoint allows you to retrieve a list of all email address that are globally suppressed.**',
  })
  .input(
    z.object({
      start_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        created: z
          .int()
          .meta({
            description:
              'A Unix timestamp indicating when the recipient was added to the global suppression list.',
          }),
        email: z
          .email()
          .meta({ description: 'The email address of the recipient who is globally suppressed.' }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
