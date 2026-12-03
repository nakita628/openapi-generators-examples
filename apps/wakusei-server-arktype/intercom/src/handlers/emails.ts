import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmailListSchema, EmailSettingSchema } from '../components'

export const getEmails = os
  .route({
    method: 'GET',
    path: '/emails',
    tags: ['Emails'],
    summary: 'List all email settings',
    description:
      'Lists all sender email address settings for the workspace\n\nRequires the `read_emails` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .output(EmailListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailsId = os
  .route({
    method: 'GET',
    path: '/emails/{id}',
    tags: ['Emails'],
    summary: 'Retrieve an email setting',
    description:
      'Fetches a specific email setting by its unique identifier\n\nRequires the `read_emails` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string') }))
  .output(EmailSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
