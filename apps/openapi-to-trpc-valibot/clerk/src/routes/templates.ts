import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesTemplateType: t.procedure
    .input(
      v.object({
        template_type: v.picklist(['email', 'sms']),
        paginated: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(v.array(TemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateTypeSlug: t.procedure
    .input(v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }))
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateTypeSlug: t.procedure
    .input(
      v.object({
        template_type: v.picklist(['email', 'sms']),
        slug: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('The user-friendly name of the template')),
        ),
        subject: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The email subject.\nApplicable only to email templates.'),
          ),
        ),
        markup: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The editor markup used to generate the body of the template'),
          ),
        ),
        body: v.optional(
          v.pipe(v.string(), v.description('The template body before variable interpolation')),
        ),
        delivered_by_clerk: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Clerk should deliver emails or SMS messages based on the current template',
            ),
          ),
        ),
        from_email_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        ),
        reply_to_email_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        ),
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugRevert: t.procedure
    .input(v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }))
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugPreview: t.procedure
    .input(
      v.object({
        template_type: v.string(),
        slug: v.string(),
        subject: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The email subject.\nApplicable only to email templates.'),
          ),
        ),
        body: v.optional(
          v.pipe(v.string(), v.description('The template body before variable interpolation')),
        ),
        from_email_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        ),
        reply_to_email_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugToggleDelivery: t.procedure
    .input(
      v.object({
        template_type: v.picklist(['email', 'sms']),
        slug: v.string(),
        delivered_by_clerk: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether Clerk should deliver emails or SMS messages based on the current template',
            ),
          ),
        ),
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
