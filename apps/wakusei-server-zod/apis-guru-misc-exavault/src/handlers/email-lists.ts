import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmailListCollectionResponseSchema,
  EmailListResponseSchema,
  EmptyResponseSchema,
} from '../components'

export const getEmailLists = os
  .route({
    method: 'GET',
    path: '/email-lists',
    tags: ['Email Lists'],
    summary: 'Get all email groups',
    description: 'List all email groups for authenticated user',
    successDescription: 'Successful operation',
  })
  .input(z.object({ include: z.string().exactOptional() }))
  .output(EmailListCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmailLists = os
  .route({
    method: 'POST',
    path: '/email-lists',
    tags: ['Email Lists'],
    summary: 'Create new email list',
    description:
      'Create a new email list. Among other things, email lists can be used to send files or share folders with a group of email addresses at once.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      emails: z
        .array(z.string())
        .meta({
          description: 'Array of email addresses to include in the email list. ',
          examples: [['johns@example.com', 'jdoe@example.com']],
        }),
      name: z
        .string()
        .meta({ description: 'Name of the email list. ', examples: ['My friends list'] }),
    }),
  )
  .output(EmailListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailListsId = os
  .route({
    method: 'GET',
    path: '/email-lists/{id}',
    tags: ['Email Lists'],
    summary: 'Get individual email group',
    description:
      "Retrieve all the details of a specific email list including it's name, when it was created and all the email addresses that belong to the group.",
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      include: z.string().exactOptional(),
    }),
  )
  .output(EmailListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmailListsId = os
  .route({
    method: 'DELETE',
    path: '/email-lists/{id}',
    tags: ['Email Lists'],
    summary: 'Delete an email group with given id',
    description:
      'Permanently delete an email group. This action is not reversible. We recommend making a user confirm this action before sending the API call. ',
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEmailListsId = os
  .route({
    method: 'PATCH',
    path: '/email-lists/{id}',
    tags: ['Email Lists'],
    summary: 'Update an email group',
    description:
      'Add or remove emails from an email list that can be used to send and share files with groups. \n\n**Notes**\n\n*This call will **replace** your current email list in its entirety.* If you want to keep any existing emails on the list, be sure to submit the call with any current emails you want to keep on the list.  ',
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      emails: z
        .array(z.string())
        .meta({
          description: 'Email addresses that replace existing list.',
          examples: [['yuk@example.com', 'jdoe@example.com']],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name of the email list.', examples: ['My friends list'] })
        .exactOptional(),
    }),
  )
  .output(EmailListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
