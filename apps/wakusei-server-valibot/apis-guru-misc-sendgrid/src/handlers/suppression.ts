import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      end_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.pipe(
      v.partial(
        v.object({
          delete_all: v.pipe(
            v.boolean(),
            v.description('Indicates if you want to delete all blocked email addresses.'),
          ),
          emails: v.pipe(
            v.array(v.string()),
            v.description('The specific blocked email addresses that you want to delete.'),
          ),
        }),
      ),
      v.metadata({
        examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
      }),
    ),
  )
  .output(v.partial(v.object({})))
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
  .input(v.object({ email: v.pipe(v.string(), v.email()) }))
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
  .input(v.object({ email: v.pipe(v.string(), v.email()) }))
  .output(v.partial(v.object({})))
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
    v.object({
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      end_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(BounceResponseSchema))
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
    v.pipe(
      v.partial(
        v.object({
          delete_all: v.pipe(
            v.boolean(),
            v.description(
              'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
            ),
          ),
          emails: v.pipe(
            v.array(v.string()),
            v.description(
              'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
            ),
          ),
        }),
      ),
      v.metadata({
        examples: [{ delete_all: false, emails: ['example@example.com', 'example2@example.com'] }],
      }),
    ),
  )
  .output(v.nullable(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionBouncesEmail = os
  .route({
    method: 'GET',
    path: '/suppression/bounces/{email}',
    tags: ['Bounces API'],
    summary: 'Retrieve a Bounce',
    description: '**This endpoint allows you to retrieve a specific bounce by email address.**',
  })
  .input(v.object({ email: v.string() }))
  .output(v.array(BounceResponseSchema))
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
  .input(v.object({ email: v.string(), email_address: v.pipe(v.string(), v.email()) }))
  .output(v.object({}))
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
    v.object({
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      end_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.pipe(v.array(InvalidEmailSchema), v.description('The list of invalid email addresses.')),
  )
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
    v.pipe(
      v.partial(
        v.object({
          delete_all: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if you want to remove all email address from the invalid emails list.',
            ),
          ),
          emails: v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description('The list of specific email addresses that you want to remove.'),
          ),
        }),
      ),
      v.metadata({
        examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
      }),
    ),
  )
  .output(v.partial(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuppressionInvalidEmailsEmail = os
  .route({
    method: 'GET',
    path: '/suppression/invalid_emails/{email}',
    tags: ['Invalid Emails API'],
    summary: 'Retrieve a specific invalid email',
    description: '**This endpoint allows you to retrieve a specific invalid email addresses.**',
  })
  .input(v.object({ email: v.string() }))
  .output(
    v.pipe(
      v.pipe(v.array(InvalidEmailSchema), v.minLength(0), v.maxLength(1)),
      v.description('A specific invalid email.'),
    ),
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
  .input(v.object({ email: v.string() }))
  .output(v.partial(v.object({})))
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
    v.object({
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      end_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.pipe(
      v.partial(
        v.object({
          delete_all: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if you want to delete all email addresses on the spam report list.',
            ),
          ),
          emails: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of specific email addresses that you want to remove from the spam report list.',
            ),
          ),
        }),
      ),
      v.metadata({
        examples: [{ delete_all: false, emails: ['example1@example.com', 'example2@example.com'] }],
      }),
    ),
  )
  .output(v.partial(v.object({})))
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
  .input(v.object({ email: v.pipe(v.string(), v.email()) }))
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
  .input(v.object({ email: v.pipe(v.string(), v.email()) }))
  .output(v.partial(v.object({})))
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
    v.object({
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      end_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.object({
        created: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'A Unix timestamp indicating when the recipient was added to the global suppression list.',
          ),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address of the recipient who is globally suppressed.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
