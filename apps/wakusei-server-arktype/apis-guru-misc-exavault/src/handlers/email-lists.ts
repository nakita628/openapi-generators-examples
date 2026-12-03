import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'include?': type('string') }))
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
    type({
      emails: type('string[]').describe('Array of email addresses to include in the email list. '),
      name: type('string').describe('Name of the email list. '),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'emails?': type('string[]').describe('Email addresses that replace existing list.'),
      'name?': type('string').describe('Name of the email list.'),
    }),
  )
  .output(EmailListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
