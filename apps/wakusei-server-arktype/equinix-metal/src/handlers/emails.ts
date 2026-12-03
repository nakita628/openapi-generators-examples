import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid'), 'default?': type('boolean') }))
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
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
