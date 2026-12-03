import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'generations?': type("'legacy' | 'dynamic' | 'legacy,dynamic'"),
      page_size: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 200'),
      'page_token?': type('string'),
    }),
  )
  .output(
    type({
      '_metadata?': MetadataSchema,
      'result?': type(TransactionalTemplatesTemplateLeanSchema).array().describe(''),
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
    type({
      'generation?': type("'legacy' | 'dynamic'").describe(
        'Defines whether the template supports dynamic replacement.',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name for the new transactional template.'),
    }),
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
  .input(type({ template_id: type('string') }))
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
    type({
      template_id: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name for the new transactional template.'),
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
  .input(type({ template_id: type('string') }))
  .output(type({}))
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
    type({
      template_id: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the transactional template.'),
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
    type({
      template_id: type('string.uuid'),
      'active?': type('0 | 1').describe(
        'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
      ),
      'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
      'generate_plain_content?': type('boolean').describe(
        'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
      ),
      'html_content?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
        )
        .describe('The HTML content of the version. Maximum of 1048576 bytes allowed.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Name of the transactional template version.'),
      'plain_content?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
        )
        .describe(
          'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
        ),
      subject: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Subject of the new transactional template version.'),
      'test_data?': type('string').describe(
        'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
      ),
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
  .input(type({ template_id: type('string.uuid'), version_id: type('string.uuid') }))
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
  .input(type({ template_id: type('string.uuid'), version_id: type('string.uuid') }))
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
    type({
      template_id: type('string.uuid'),
      version_id: type('string.uuid'),
      'active?': type('0 | 1').describe(
        'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
      ),
      'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
      'generate_plain_content?': type('boolean').describe(
        'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
      ),
      'html_content?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
        )
        .describe('The HTML content of the version. Maximum of 1048576 bytes allowed.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Name of the transactional template version.'),
      'plain_content?': type('string')
        .narrow(
          (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
        )
        .describe(
          'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
        ),
      subject: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Subject of the new transactional template version.'),
      'test_data?': type('string').describe(
        'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
      ),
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
  .input(type({ template_id: type('string.uuid'), version_id: type('string.uuid') }))
  .output(TransactionalTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
