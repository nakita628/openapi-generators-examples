import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      domain_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Obligated domain name for getting mailboxes.'),
        ),
      ),
    }),
  )
  .output(v.array(MailboxSchema))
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
    v.object({
      mailboxName: v.string(),
      mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')),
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
    v.object({
      mailboxName: v.string(),
      mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')),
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
    v.object({
      mailboxName: v.string(),
      mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')),
      copy_to_myself: v.optional(v.pipe(v.boolean(), v.description('Copy to myself'))),
      email_addresses: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('E-mail addresses to which e-mails are forwarded'),
        ),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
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
    v.object({
      mailboxName: v.string(),
      mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
      message: v.optional(v.pipe(v.string(), v.description('Message'))),
      subject: v.optional(v.pipe(v.string(), v.description('Subject'))),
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
    v.object({
      mailboxName: v.string(),
      mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
