import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      template_type: v.picklist(['email', 'sms']),
      paginated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(v.array(TemplateSchema))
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
  .input(v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }))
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
    v.object({
      template_type: v.picklist(['email', 'sms']),
      slug: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('The user-friendly name of the template'))),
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
  .input(v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
