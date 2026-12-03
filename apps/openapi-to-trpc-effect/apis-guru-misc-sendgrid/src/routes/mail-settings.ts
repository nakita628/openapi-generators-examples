import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.Array(
            Schema.Struct({
              description: Schema.String.annotate({
                description: 'A description of the mail setting.',
              }),
              enabled: Schema.Boolean.annotate({
                description: 'Indicates if this mail setting is currently enabled.',
              }),
              name: Schema.String.annotate({ description: 'The name of the mail setting.' }),
              title: Schema.String.annotate({ description: 'The title of the mail setting.' }),
            }),
          ).annotate({ description: 'The list of all mail settings.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsAddressWhitelist: t.procedure
    .output(Schema.toStandardSchemaV1(MailSettingsAddressWhitelabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMailSettingsAddressWhitelist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if your email address whitelist is enabled.',
            }),
          ),
          list: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Either a single email address that you want whitelisted or a domain, for which all email addresses belonging to this domain will be whitelisted.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ enabled: true, list: ['email1@example.com', 'example.com'] }],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailSettingsAddressWhitelabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsBouncePurge: t.procedure
    .output(Schema.toStandardSchemaV1(MailSettingsBouncePurgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMailSettingsBouncePurge: t.procedure
    .input(Schema.toStandardSchemaV1(MailSettingsBouncePurgeSchema))
    .output(Schema.toStandardSchemaV1(MailSettingsBouncePurgeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsFooter: t.procedure
    .output(Schema.toStandardSchemaV1(MailSettingsFooterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMailSettingsFooter: t.procedure
    .input(Schema.toStandardSchemaV1(MailSettingsFooterSchema))
    .output(Schema.toStandardSchemaV1(MailSettingsFooterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsForwardBounce: t.procedure
    .output(Schema.toStandardSchemaV1(MailSettingsForwardBounceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMailSettingsForwardBounce: t.procedure
    .input(Schema.toStandardSchemaV1(MailSettingsForwardBounceSchema))
    .output(Schema.toStandardSchemaV1(MailSettingsForwardBounceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsForwardSpam: t.procedure
    .output(Schema.toStandardSchemaV1(MailSettingsForwardSpamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMailSettingsForwardSpam: t.procedure
    .input(Schema.toStandardSchemaV1(MailSettingsForwardSpamSchema))
    .output(Schema.toStandardSchemaV1(MailSettingsForwardSpamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailSettingsTemplate: t.procedure
    .output(Schema.toStandardSchemaV1(MailSettingsTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMailSettingsTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if you want to enable the legacy email template mail setting.',
            }),
          ),
          html_content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new HTML content for your legacy email template.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ enabled: true, html_content: '<% body %>' }] }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'Indicates if the legacy email template mail setting is enabled.',
          }),
          html_content: Schema.String.annotate({
            description: 'The HTML content of your legacy email template.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
