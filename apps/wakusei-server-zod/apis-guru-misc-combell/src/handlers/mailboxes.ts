import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateMailboxRequestSchema, MailboxDetailSchema, MailboxSchema } from '../components'

export const getMailboxes = os
  .route({
    method: 'GET',
    path: '/mailboxes',
    tags: ['Mailboxes'],
    summary: 'Gets your mailboxes.',
    description: 'Currently only supports getting the mailboxes filtered by domain name.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      domain_name: z
        .string()
        .nullable()
        .meta({ description: 'Obligated domain name for getting mailboxes.' })
        .exactOptional(),
    }),
  )
  .output(z.array(MailboxSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMailboxes = os
  .route({
    method: 'POST',
    path: '/mailboxes',
    tags: ['Mailboxes'],
    summary: 'Create a new mailbox.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(CreateMailboxRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMailboxesMailboxName = os
  .route({
    method: 'GET',
    path: '/mailboxes/{mailboxName}',
    tags: ['Mailboxes'],
    summary: 'Get a specific mailbox',
    successDescription: 'Success',
  })
  .input(
    z.object({
      mailboxName: z.string(),
      mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
    }),
  )
  .output(MailboxDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMailboxesMailboxName = os
  .route({
    method: 'DELETE',
    path: '/mailboxes/{mailboxName}',
    tags: ['Mailboxes'],
    summary: 'Delete a mailbox',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      mailboxName: z.string(),
      mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMailboxesMailboxNameAutoforward = os
  .route({
    method: 'PUT',
    path: '/mailboxes/{mailboxName}/autoforward',
    tags: ['Mailboxes'],
    summary: 'Configure auto-forward for mailbox',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      mailboxName: z.string(),
      mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
      copy_to_myself: z.boolean().meta({ description: 'Copy to myself' }).exactOptional(),
      email_addresses: z
        .array(z.string())
        .meta({ description: 'E-mail addresses to which e-mails are forwarded' })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMailboxesMailboxNameAutoreply = os
  .route({
    method: 'PUT',
    path: '/mailboxes/{mailboxName}/autoreply',
    tags: ['Mailboxes'],
    summary: 'Configure auto-reply for mailbox',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      mailboxName: z.string(),
      mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
      enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      message: z.string().meta({ description: 'Message' }).exactOptional(),
      subject: z.string().meta({ description: 'Subject' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMailboxesMailboxNamePassword = os
  .route({
    method: 'PUT',
    path: '/mailboxes/{mailboxName}/password',
    tags: ['Mailboxes'],
    summary: 'Change password for mailbox',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      mailboxName: z.string(),
      mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
      password: z
        .string()
        .meta({
          description:
            'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
