import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesTemplateType: t.procedure
    .input(
      z.object({
        template_type: z.enum(['email', 'sms']),
        paginated: z.boolean().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(z.array(TemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateTypeSlug: t.procedure
    .input(z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() }))
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateTypeSlug: t.procedure
    .input(
      z.object({
        template_type: z.enum(['email', 'sms']),
        slug: z.string(),
        name: z
          .string()
          .meta({ description: 'The user-friendly name of the template' })
          .exactOptional(),
        subject: z
          .string()
          .nullable()
          .meta({ description: 'The email subject.\nApplicable only to email templates.' })
          .exactOptional(),
        markup: z
          .string()
          .nullable()
          .meta({ description: 'The editor markup used to generate the body of the template' })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'The template body before variable interpolation' })
          .exactOptional(),
        delivered_by_clerk: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether Clerk should deliver emails or SMS messages based on the current template',
          })
          .exactOptional(),
        from_email_name: z
          .string()
          .meta({
            description:
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
        reply_to_email_name: z
          .string()
          .meta({
            description:
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugRevert: t.procedure
    .input(z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() }))
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugPreview: t.procedure
    .input(
      z.object({
        template_type: z.string(),
        slug: z.string(),
        subject: z
          .string()
          .nullable()
          .meta({ description: 'The email subject.\nApplicable only to email templates.' })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'The template body before variable interpolation' })
          .exactOptional(),
        from_email_name: z
          .string()
          .meta({
            description:
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
        reply_to_email_name: z
          .string()
          .meta({
            description:
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateTypeSlugToggleDelivery: t.procedure
    .input(
      z.object({
        template_type: z.enum(['email', 'sms']),
        slug: z.string(),
        delivered_by_clerk: z
          .boolean()
          .meta({
            description:
              'Whether Clerk should deliver emails or SMS messages based on the current template',
          })
          .exactOptional(),
      }),
    )
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
