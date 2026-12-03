import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      generations: v.optional(
        v.optional(v.picklist(['legacy', 'dynamic', 'legacy,dynamic']), 'legacy'),
      ),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
        v.maxValue(200),
      ),
      page_token: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        _metadata: MetadataSchema,
        result: v.pipe(v.array(TransactionalTemplatesTemplateLeanSchema), v.description('')),
      }),
    ),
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
    v.pipe(
      v.object({
        generation: v.pipe(
          v.optional(v.picklist(['legacy', 'dynamic']), 'legacy'),
          v.description('Defines whether the template supports dynamic replacement.'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name for the new transactional template.'),
        ),
      }),
      v.metadata({ examples: [{ generation: 'dynamic', name: 'example_name' }] }),
    ),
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
  .input(v.object({ template_id: v.string() }))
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
    v.object({
      template_id: v.string(),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name for the new transactional template.'),
        ),
      ),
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
  .input(v.object({ template_id: v.string() }))
  .output(v.object({}))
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
    v.object({
      template_id: v.string(),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the transactional template.'),
        ),
      ),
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
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      active: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
          ),
        ),
      ),
      editor: v.optional(
        v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
      ),
      generate_plain_content: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          ),
        ),
      ),
      html_content: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1048576)),
          v.description('The HTML content of the version. Maximum of 1048576 bytes allowed.'),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('Name of the transactional template version.'),
      ),
      plain_content: v.optional(
        v.pipe(
          v.optional(
            v.pipe(v.string(), v.maxCodePoints(1048576)),
            '<generated from html_content if left empty>',
          ),
          v.description(
            'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
          ),
        ),
      ),
      subject: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Subject of the new transactional template version.'),
      ),
      test_data: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
          ),
        ),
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
  .input(
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      active: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
          ),
        ),
      ),
      editor: v.optional(
        v.pipe(v.picklist(['code', 'design']), v.description('The editor used in the UI.')),
      ),
      generate_plain_content: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          ),
        ),
      ),
      html_content: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1048576)),
          v.description('The HTML content of the version. Maximum of 1048576 bytes allowed.'),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('Name of the transactional template version.'),
      ),
      plain_content: v.optional(
        v.pipe(
          v.optional(
            v.pipe(v.string(), v.maxCodePoints(1048576)),
            '<generated from html_content if left empty>',
          ),
          v.description(
            'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
          ),
        ),
      ),
      subject: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Subject of the new transactional template version.'),
      ),
      test_data: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
          ),
        ),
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
  .input(
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(TransactionalTemplateVersionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
