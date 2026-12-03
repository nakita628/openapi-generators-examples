import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'domain_name?': type('string | null').describe(
        'Obligated domain name for getting mailboxes.',
      ),
    }),
  )
  .output(type(MailboxSchema).array())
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
    type({ mailboxName: type('string'), mailbox_name: type('string').describe('Mailbox name.') }),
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
    type({ mailboxName: type('string'), mailbox_name: type('string').describe('Mailbox name.') }),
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
    type({
      mailboxName: type('string'),
      mailbox_name: type('string').describe('Mailbox name.'),
      'copy_to_myself?': type('boolean').describe('Copy to myself'),
      'email_addresses?': type('string[]').describe(
        'E-mail addresses to which e-mails are forwarded',
      ),
      'enabled?': type('boolean').describe('Enabled'),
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
    type({
      mailboxName: type('string'),
      mailbox_name: type('string').describe('Mailbox name.'),
      'enabled?': type('boolean').describe('Enabled'),
      'message?': type('string').describe('Message'),
      'subject?': type('string').describe('Subject'),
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
    type({
      mailboxName: type('string'),
      mailbox_name: type('string').describe('Mailbox name.'),
      'password?': type('string').describe(
        'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
