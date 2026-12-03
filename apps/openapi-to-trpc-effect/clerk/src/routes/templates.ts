import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesTemplateType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_type: Schema.Literals(['email', 'sms']),
          paginated: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateTypeSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateTypeSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_type: Schema.Literals(['email', 'sms']),
          slug: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The user-friendly name of the template' }),
          ),
          subject: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The email subject.\nApplicable only to email templates.',
            }),
          ),
          markup: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The editor markup used to generate the body of the template',
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The template body before variable interpolation',
            }),
          ),
          delivered_by_clerk: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether Clerk should deliver emails or SMS messages based on the current template',
            }),
          ),
          from_email_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            }),
          ),
          reply_to_email_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugRevert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_type: Schema.Literals(['email', 'sms']), slug: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_type: Schema.String,
          slug: Schema.String,
          subject: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The email subject.\nApplicable only to email templates.',
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The template body before variable interpolation',
            }),
          ),
          from_email_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            }),
          ),
          reply_to_email_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugToggleDelivery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_type: Schema.Literals(['email', 'sms']),
          slug: Schema.String,
          delivered_by_clerk: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether Clerk should deliver emails or SMS messages based on the current template',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
