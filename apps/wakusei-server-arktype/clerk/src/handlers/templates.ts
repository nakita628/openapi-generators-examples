import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      template_type: type("'email' | 'sms'"),
      'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(TemplateSchema).array())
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
  .input(type({ template_type: type("'email' | 'sms'"), slug: type('string') }))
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
    type({
      template_type: type("'email' | 'sms'"),
      slug: type('string'),
      'name?': type('string').describe('The user-friendly name of the template'),
      'subject?': type('string | null').describe(
        'The email subject.\nApplicable only to email templates.',
      ),
      'markup?': type('string | null').describe(
        'The editor markup used to generate the body of the template',
      ),
      'body?': type('string').describe('The template body before variable interpolation'),
      'delivered_by_clerk?': type('boolean | null').describe(
        'Whether Clerk should deliver emails or SMS messages based on the current template',
      ),
      'from_email_name?': type('string').describe(
        "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
      ),
      'reply_to_email_name?': type('string').describe(
        "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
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
  .input(type({ template_type: type("'email' | 'sms'"), slug: type('string') }))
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
    type({
      template_type: type('string'),
      slug: type('string'),
      'subject?': type('string | null').describe(
        'The email subject.\nApplicable only to email templates.',
      ),
      'body?': type('string').describe('The template body before variable interpolation'),
      'from_email_name?': type('string').describe(
        "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
      ),
      'reply_to_email_name?': type('string').describe(
        "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
      ),
    }),
  )
  .output(type({}))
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
    type({
      template_type: type("'email' | 'sms'"),
      slug: type('string'),
      'delivered_by_clerk?': type('boolean').describe(
        'Whether Clerk should deliver emails or SMS messages based on the current template',
      ),
    }),
  )
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
