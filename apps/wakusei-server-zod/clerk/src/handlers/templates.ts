import { os } from '@orpc/server'
import * as z from 'zod'
import { TemplateSchema } from '../components'

export const getTemplatesTemplateType = os
  .route({
    method: 'GET',
    path: '/templates/{template_type}',
    tags: ['Email & SMS Templates'],
    summary: 'List all templates',
    description: 'Returns a list of all templates.\nThe templates are returned sorted by position.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      template_type: z.enum(['email', 'sms']),
      paginated: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(TemplateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateTypeSlug = os
  .route({
    method: 'GET',
    path: '/templates/{template_type}/{slug}',
    tags: ['Email & SMS Templates'],
    summary: 'Retrieve a template',
    description: 'Returns the details of a template',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() }))
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplatesTemplateTypeSlug = os
  .route({
    method: 'PUT',
    path: '/templates/{template_type}/{slug}',
    tags: ['Email & SMS Templates'],
    summary: 'Update a template for a given type and slug',
    description: 'Updates the existing template of the given type and slug',
    deprecated: true,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateTypeSlugRevert = os
  .route({
    method: 'POST',
    path: '/templates/{template_type}/{slug}/revert',
    tags: ['Email & SMS Templates'],
    summary: 'Revert a template',
    description: 'Reverts an updated template to its default state',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(z.object({ template_type: z.enum(['email', 'sms']), slug: z.string() }))
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateTypeSlugPreview = os
  .route({
    method: 'POST',
    path: '/templates/{template_type}/{slug}/preview',
    tags: ['Email & SMS Templates'],
    summary: 'Preview changes to a template',
    description: 'Returns a preview of a template for a given template_type, slug and body',
    deprecated: true,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateTypeSlugToggleDelivery = os
  .route({
    method: 'POST',
    path: '/templates/{template_type}/{slug}/toggle_delivery',
    tags: ['Email & SMS Templates'],
    summary: 'Toggle the delivery by Clerk for a template of a given type and slug',
    description:
      'Toggles the delivery by Clerk for a template of a given type and slug.\nIf disabled, Clerk will not deliver the resulting email or SMS.\nThe app developer will need to listen to the `email.created` or `sms.created` webhooks in order to handle delivery themselves.',
    deprecated: true,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
