import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MetadataSchema,
  TransactionalTemplateSchema,
  TransactionalTemplateVersionOutputSchema,
  TransactionalTemplatesTemplateLeanSchema,
} from '../components'

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/templates',
    tags: ['Transactional Templates'],
    summary: 'Retrieve paged transactional templates.',
    description: '**This endpoint allows you to retrieve all transactional templates.**',
  })
  .input(
    z.object({
      generations: z
        .enum(['legacy', 'dynamic', 'legacy,dynamic'])
        .default('legacy')
        .exactOptional(),
      page_size: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(200),
      ),
      page_token: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      _metadata: MetadataSchema.exactOptional(),
      result: z
        .array(TransactionalTemplatesTemplateLeanSchema)
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplates = os
  .route({
    method: 'POST',
    path: '/templates',
    tags: ['Transactional Templates'],
    summary: 'Create a transactional template.',
    description: '**This endpoint allows you to create a transactional template.**',
    successStatus: 201,
  })
  .input(
    z
      .object({
        generation: z
          .enum(['legacy', 'dynamic'])
          .default('legacy')
          .meta({ description: 'Defines whether the template supports dynamic replacement.' })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({ description: 'The name for the new transactional template.' }),
      })
      .meta({ examples: [{ generation: 'dynamic', name: 'example_name' }] }),
  )
  .output(TransactionalTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/templates/{template_id}',
    tags: ['Transactional Templates'],
    summary: 'Retrieve a single transactional template.',
    description: '**This endpoint allows you to retrieve a single transactional template.**',
  })
  .input(z.object({ template_id: z.string() }))
  .output(TransactionalTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateId = os
  .route({
    method: 'POST',
    path: '/templates/{template_id}',
    tags: ['Transactional Templates'],
    summary: 'Duplicate a transactional template.',
    description: '**This endpoint allows you to duplicate a transactional template.**',
    successStatus: 201,
  })
  .input(
    z.object({
      template_id: z.string(),
      name: z
        .string()
        .max(100)
        .meta({ description: 'The name for the new transactional template.' })
        .exactOptional(),
    }),
  )
  .output(TransactionalTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesTemplateId = os
  .route({
    method: 'DELETE',
    path: '/templates/{template_id}',
    tags: ['Transactional Templates'],
    summary: 'Delete a template.',
    description: '**This endpoint allows you to delete a transactional template.**',
    successStatus: 204,
  })
  .input(z.object({ template_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTemplatesTemplateId = os
  .route({
    method: 'PATCH',
    path: '/templates/{template_id}',
    tags: ['Transactional Templates'],
    summary: 'Edit a transactional template.',
    description:
      '**This endpoint allows you to edit the name of a transactional template.**\n\nTo edit the template itself, [create a new transactional template version](https://sendgrid.api-docs.io/v3.0/transactional-templates-versions/create-a-new-transactional-template-version).',
  })
  .input(
    z.object({
      template_id: z.string(),
      name: z
        .string()
        .max(100)
        .meta({ description: 'The name of the transactional template.' })
        .exactOptional(),
    }),
  )
  .output(TransactionalTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateIdVersions = os
  .route({
    method: 'POST',
    path: '/templates/{template_id}/versions',
    tags: ['Transactional Templates Versions'],
    summary: 'Create a new transactional template version.',
    description: '**This endpoint allows you to create a new version of a template.**',
    successStatus: 201,
  })
  .input(
    z.object({
      template_id: z.uuid(),
      active: z
        .union([z.literal(0), z.literal(1)])
        .meta({
          description:
            'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
        })
        .exactOptional(),
      editor: z
        .enum(['code', 'design'])
        .meta({ description: 'The editor used in the UI.' })
        .exactOptional(),
      generate_plain_content: z
        .boolean()
        .default(true)
        .meta({
          description:
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        })
        .exactOptional(),
      html_content: z
        .string()
        .max(1048576)
        .meta({ description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.' })
        .exactOptional(),
      name: z
        .string()
        .max(100)
        .meta({ description: 'Name of the transactional template version.' }),
      plain_content: z
        .string()
        .max(1048576)
        .default('<generated from html_content if left empty>')
        .meta({
          description:
            'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
        })
        .exactOptional(),
      subject: z
        .string()
        .max(255)
        .meta({ description: 'Subject of the new transactional template version.' }),
      test_data: z
        .string()
        .meta({
          description:
            'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
        })
        .exactOptional(),
    }),
  )
  .output(TransactionalTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIdVersionsVersionId = os
  .route({
    method: 'GET',
    path: '/templates/{template_id}/versions/{version_id}',
    tags: ['Transactional Templates Versions'],
    summary: 'Retrieve a specific transactional template version.',
    description: '**This endpoint allows you to retrieve a specific version of a template.**',
  })
  .input(z.object({ template_id: z.uuid(), version_id: z.uuid() }))
  .output(TransactionalTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesTemplateIdVersionsVersionId = os
  .route({
    method: 'DELETE',
    path: '/templates/{template_id}/versions/{version_id}',
    tags: ['Transactional Templates Versions'],
    summary: 'Delete a transactional template version.',
    description: '**This endpoint allows you to delete a transactional template version.**',
    successStatus: 204,
  })
  .input(z.object({ template_id: z.uuid(), version_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTemplatesTemplateIdVersionsVersionId = os
  .route({
    method: 'PATCH',
    path: '/templates/{template_id}/versions/{version_id}',
    tags: ['Transactional Templates Versions'],
    summary: 'Edit a transactional template version.',
    description: '**This endpoint allows you to edit the content of your template version.**',
  })
  .input(
    z.object({
      template_id: z.uuid(),
      version_id: z.uuid(),
      active: z
        .union([z.literal(0), z.literal(1)])
        .meta({
          description:
            'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
        })
        .exactOptional(),
      editor: z
        .enum(['code', 'design'])
        .meta({ description: 'The editor used in the UI.' })
        .exactOptional(),
      generate_plain_content: z
        .boolean()
        .default(true)
        .meta({
          description:
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        })
        .exactOptional(),
      html_content: z
        .string()
        .max(1048576)
        .meta({ description: 'The HTML content of the version. Maximum of 1048576 bytes allowed.' })
        .exactOptional(),
      name: z
        .string()
        .max(100)
        .meta({ description: 'Name of the transactional template version.' }),
      plain_content: z
        .string()
        .max(1048576)
        .default('<generated from html_content if left empty>')
        .meta({
          description:
            'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
        })
        .exactOptional(),
      subject: z
        .string()
        .max(255)
        .meta({ description: 'Subject of the new transactional template version.' }),
      test_data: z
        .string()
        .meta({
          description:
            'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
        })
        .exactOptional(),
    }),
  )
  .output(TransactionalTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateIdVersionsVersionIdActivate = os
  .route({
    method: 'POST',
    path: '/templates/{template_id}/versions/{version_id}/activate',
    tags: ['Transactional Templates Versions'],
    summary: 'Activate a transactional template version.',
    description: '**This endpoint allows you to activate a version of one of your templates.**',
  })
  .input(z.object({ template_id: z.uuid(), version_id: z.uuid() }))
  .output(TransactionalTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
