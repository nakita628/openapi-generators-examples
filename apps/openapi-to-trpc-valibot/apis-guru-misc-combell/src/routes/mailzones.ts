import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AntiSpamTypesSchema, MailZoneSchema } from '../components'

const t = initTRPC.create()

export const mailzonesRouter = t.router({
  getMailzonesDomainName: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        domainName: v.string(),
      }),
    )
    .output(MailZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameAliases: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        domainName: v.string(),
        destinations: v.optional(
          v.pipe(v.array(v.string()), v.description('The alias destination e-mail addresses')),
        ),
        email_address: v.optional(v.pipe(v.string(), v.description('The alias e-mail'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameAliasesEmailAddress: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        email_address: v.pipe(v.string(), v.description('Alias e-mail address.')),
        domainName: v.string(),
        emailAddress: v.string(),
        destinations: v.optional(
          v.pipe(v.array(v.string()), v.description('The alias destination e-mail addresses')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameAliasesEmailAddress: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        email_address: v.pipe(v.string(), v.description('Alias e-mail address.')),
        domainName: v.string(),
        emailAddress: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameAntispam: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        domainName: v.string(),
        type: v.optional(AntiSpamTypesSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameCatchall: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        domainName: v.string(),
        email_address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameCatchallEmailAddress: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        email_address: v.pipe(
          v.string(),
          v.description(
            'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
          ),
        ),
        domainName: v.string(),
        emailAddress: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameSmtpdomains: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        domainName: v.string(),
        hostname: v.optional(v.pipe(v.string(), v.description('The smtp domain name'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameSmtpdomainsHostname: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        hostname: v.pipe(v.string(), v.description('Smtp domain name.')),
        domainName: v.string(),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameSmtpdomainsHostname: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
        hostname: v.pipe(v.string(), v.description('Smtp domain name.')),
        domainName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
