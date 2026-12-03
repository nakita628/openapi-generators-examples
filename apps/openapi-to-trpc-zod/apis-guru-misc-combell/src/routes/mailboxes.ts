import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateMailboxRequestSchema, MailboxDetailSchema, MailboxSchema } from '../components'

const t = initTRPC.create()

export const mailboxesRouter = t.router({
  getMailboxes: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailboxes: t.procedure.input(CreateMailboxRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMailboxesMailboxName: t.procedure
    .input(
      z.object({
        mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
        mailboxName: z.string(),
      }),
    )
    .output(MailboxDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailboxesMailboxName: t.procedure
    .input(
      z.object({
        mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
        mailboxName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNameAutoforward: t.procedure
    .input(
      z.object({
        mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
        mailboxName: z.string(),
        copy_to_myself: z.boolean().meta({ description: 'Copy to myself' }).exactOptional(),
        email_addresses: z
          .array(z.string())
          .meta({ description: 'E-mail addresses to which e-mails are forwarded' })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNameAutoreply: t.procedure
    .input(
      z.object({
        mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
        mailboxName: z.string(),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
        message: z.string().meta({ description: 'Message' }).exactOptional(),
        subject: z.string().meta({ description: 'Subject' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNamePassword: t.procedure
    .input(
      z.object({
        mailbox_name: z.string().meta({ description: 'Mailbox name.' }),
        mailboxName: z.string(),
        password: z
          .string()
          .meta({
            description:
              'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
