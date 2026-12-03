import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateEmailInputSchema, EmailSchema } from '../components'

export const postEmails = os
  .route({
    method: 'POST',
    path: '/emails',
    tags: ['Emails'],
    summary: 'Create an email',
    description: 'Add a new email address to the current user.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(CreateEmailInputSchema)
  .output(EmailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailsId = os
  .route({
    method: 'GET',
    path: '/emails/{id}',
    tags: ['Emails'],
    summary: 'Retrieve an email',
    description: 'Provides one of the user’s emails.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(EmailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEmailsId = os
  .route({
    method: 'PUT',
    path: '/emails/{id}',
    tags: ['Emails'],
    summary: 'Update the email',
    description: 'Updates the email.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      default: v.optional(v.boolean()),
    }),
  )
  .output(EmailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEmailsId = os
  .route({
    method: 'DELETE',
    path: '/emails/{id}',
    tags: ['Emails'],
    summary: 'Delete the email',
    description: 'Deletes the email.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
