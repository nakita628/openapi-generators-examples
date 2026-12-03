import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        result: v.pipe(
          v.array(
            v.object({
              description: v.pipe(v.string(), v.description('A description of the mail setting.')),
              enabled: v.pipe(
                v.boolean(),
                v.description('Indicates if this mail setting is currently enabled.'),
              ),
              name: v.pipe(v.string(), v.description('The name of the mail setting.')),
              title: v.pipe(v.string(), v.description('The title of the mail setting.')),
            }),
          ),
          v.description('The list of all mail settings.'),
        ),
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
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('Indicates if your email address whitelist is enabled.'),
            ),
            list: v.pipe(
              v.array(v.string()),
              v.description(
                'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }] }),
      ),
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
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if you want to enable the legacy email template mail setting.',
              ),
            ),
            html_content: v.pipe(
              v.string(),
              v.description('The new HTML content for your legacy email template.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ enabled: true, html_content: '<% body %>' }] }),
      ),
    )
    .output(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('Indicates if the legacy email template mail setting is enabled.'),
        ),
        html_content: v.pipe(
          v.string(),
          v.description('The HTML content of your legacy email template.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
