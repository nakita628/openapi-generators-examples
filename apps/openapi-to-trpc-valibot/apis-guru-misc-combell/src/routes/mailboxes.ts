import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateMailboxRequestSchema, MailboxDetailSchema, MailboxSchema } from '../components'

const t = initTRPC.create()

export const mailboxesRouter = t.router({
  getMailboxes: t.procedure
    .input(
      v.partial(
        v.object({
          domain_name: v.pipe(
            v.nullable(v.string()),
            v.description('Obligated domain name for getting mailboxes.'),
          ),
        }),
      ),
    )
    .output(v.array(MailboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailboxes: t.procedure.input(CreateMailboxRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMailboxesMailboxName: t.procedure
    .input(
      v.object({
        mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')),
        mailboxName: v.string(),
      }),
    )
    .output(MailboxDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailboxesMailboxName: t.procedure
    .input(
      v.object({
        mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')),
        mailboxName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNameAutoforward: t.procedure
    .input(
      v.object({
        mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')),
        mailboxName: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNameAutoreply: t.procedure
    .input(
      v.object({
        mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')),
        mailboxName: v.string(),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
        message: v.optional(v.pipe(v.string(), v.description('Message'))),
        subject: v.optional(v.pipe(v.string(), v.description('Subject'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNamePassword: t.procedure
    .input(
      v.object({
        mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')),
        mailboxName: v.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
