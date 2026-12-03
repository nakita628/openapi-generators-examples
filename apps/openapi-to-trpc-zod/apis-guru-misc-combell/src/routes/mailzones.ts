import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AntiSpamTypesSchema, MailZoneSchema } from '../components'

const t = initTRPC.create()

export const mailzonesRouter = t.router({
  getMailzonesDomainName: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        domainName: z.string(),
      }),
    )
    .output(MailZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameAliases: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        domainName: z.string(),
        destinations: z
          .array(z.string())
          .meta({ description: 'The alias destination e-mail addresses' })
          .exactOptional(),
        email_address: z.string().meta({ description: 'The alias e-mail' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameAliasesEmailAddress: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        email_address: z.string().meta({ description: 'Alias e-mail address.' }),
        domainName: z.string(),
        emailAddress: z.string(),
        destinations: z
          .array(z.string())
          .meta({ description: 'The alias destination e-mail addresses' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameAliasesEmailAddress: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        email_address: z.string().meta({ description: 'Alias e-mail address.' }),
        domainName: z.string(),
        emailAddress: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameAntispam: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        domainName: z.string(),
        type: AntiSpamTypesSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameCatchall: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        domainName: z.string(),
        email_address: z
          .string()
          .meta({
            description:
              'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameCatchallEmailAddress: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        email_address: z
          .string()
          .meta({
            description:
              'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
          }),
        domainName: z.string(),
        emailAddress: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailzonesDomainNameSmtpdomains: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        domainName: z.string(),
        hostname: z.string().meta({ description: 'The smtp domain name' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailzonesDomainNameSmtpdomainsHostname: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        hostname: z.string().meta({ description: 'Smtp domain name.' }),
        domainName: z.string(),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailzonesDomainNameSmtpdomainsHostname: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
        hostname: z.string().meta({ description: 'Smtp domain name.' }),
        domainName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
