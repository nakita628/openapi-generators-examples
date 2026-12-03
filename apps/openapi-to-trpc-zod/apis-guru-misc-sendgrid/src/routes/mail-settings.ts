import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MailSettingsAddressWhitelabelSchema,
  MailSettingsBouncePurgeSchema,
  MailSettingsFooterSchema,
  MailSettingsForwardBounceSchema,
  MailSettingsForwardSpamSchema,
  MailSettingsTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const mailSettingsRouter = t.router({
  getMailSettings: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        result: z
          .array(
            z.object({
              description: z.string().meta({ description: 'A description of the mail setting.' }),
              enabled: z
                .boolean()
                .meta({ description: 'Indicates if this mail setting is currently enabled.' }),
              name: z.string().meta({ description: 'The name of the mail setting.' }),
              title: z.string().meta({ description: 'The title of the mail setting.' }),
            }),
          )
          .meta({ description: 'The list of all mail settings.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsAddressWhitelist: t.procedure
    .output(MailSettingsAddressWhitelabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMailSettingsAddressWhitelist: t.procedure
    .input(
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if your email address whitelist is enabled.' })
            .exactOptional(),
          list: z
            .array(z.string())
            .meta({
              description:
                'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }] }),
    )
    .output(MailSettingsAddressWhitelabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsBouncePurge: t.procedure.output(MailSettingsBouncePurgeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMailSettingsBouncePurge: t.procedure
    .input(MailSettingsBouncePurgeSchema)
    .output(MailSettingsBouncePurgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsFooter: t.procedure.output(MailSettingsFooterSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMailSettingsFooter: t.procedure
    .input(MailSettingsFooterSchema)
    .output(MailSettingsFooterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsForwardBounce: t.procedure.output(MailSettingsForwardBounceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMailSettingsForwardBounce: t.procedure
    .input(MailSettingsForwardBounceSchema)
    .output(MailSettingsForwardBounceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsForwardSpam: t.procedure.output(MailSettingsForwardSpamSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMailSettingsForwardSpam: t.procedure
    .input(MailSettingsForwardSpamSchema)
    .output(MailSettingsForwardSpamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsTemplate: t.procedure.output(MailSettingsTemplateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMailSettingsTemplate: t.procedure
    .input(
      z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Indicates if you want to enable the legacy email template mail setting.',
            })
            .exactOptional(),
          html_content: z
            .string()
            .meta({ description: 'The new HTML content for your legacy email template.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true, html_content: '<% body %>' }] }),
    )
    .output(
      z.object({
        enabled: z
          .boolean()
          .meta({ description: 'Indicates if the legacy email template mail setting is enabled.' }),
        html_content: z
          .string()
          .meta({ description: 'The HTML content of your legacy email template.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
