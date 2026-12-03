import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ContentImportSourceSchema,
  ContentImportSourcesListSchema,
  CreateContentImportSourceRequestSchema,
  CreateExternalPageRequestSchema,
  ExternalPageSchema,
  ExternalPagesListSchema,
  TagSchema,
} from '../components'

export const getAiContentImportSources = os
  .route({
    method: 'GET',
    path: '/ai/content_import_sources',
    tags: ['AI Content'],
    summary: 'List content import sources',
    description:
      'You can retrieve a list of all content import sources for a workspace.\n\n`total_count` and `pages.total_pages` are worked out from every content import source in the workspace, including deleted ones that the list leaves out, so both can be higher than the number of sources you get back across all pages. The last pages can be short or empty.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
    successDescription: 'successful',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(150),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(ContentImportSourcesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiContentImportSources = os
  .route({
    method: 'POST',
    path: '/ai/content_import_sources',
    tags: ['AI Content'],
    summary: 'Create a content import source',
    description:
      'You can create a new content import source by sending a POST request to this endpoint.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
    successDescription: 'successful',
  })
  .input(CreateContentImportSourceRequestSchema)
  .output(ContentImportSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiContentImportSourcesSourceId = os
  .route({
    method: 'GET',
    path: '/ai/content_import_sources/{source_id}',
    tags: ['AI Content'],
    summary: 'Retrieve a content import source',
    description:
      'You can retrieve a content import source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
    successDescription: 'successful',
  })
  .input(z.object({ source_id: z.string() }))
  .output(ContentImportSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAiContentImportSourcesSourceId = os
  .route({
    method: 'PUT',
    path: '/ai/content_import_sources/{source_id}',
    tags: ['AI Content'],
    summary: 'Update a content import source',
    description:
      'You can update an existing content import source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
    successDescription: 'successful',
  })
  .input(
    z.object({
      source_id: z.string(),
      sync_behavior: z
        .enum(['api', 'automatic', 'manual'])
        .meta({
          description:
            'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
          examples: ['api'],
        }),
      status: z
        .enum(['active', 'deactivated'])
        .default('active')
        .meta({ description: 'The status of the content import source.', examples: ['active'] })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
          examples: ['https://help.example.com'],
        }),
      audience_ids: z
        .xor([z.int(), z.array(z.int())])
        .nullable()
        .meta({
          description:
            'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
          examples: [[5678]],
        })
        .exactOptional(),
      apply_audience_to_existing_content: z
        .boolean()
        .default(false)
        .meta({
          description:
            'When true, the audience will be applied to all existing external pages belonging to this content import source.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .output(ContentImportSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAiContentImportSourcesSourceId = os
  .route({
    method: 'DELETE',
    path: '/ai/content_import_sources/{source_id}',
    tags: ['AI Content'],
    summary: 'Delete a content import source',
    description:
      'You can delete a content import source by making a DELETE request this endpoint. This will also delete all external pages that were imported from this source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
    successStatus: 204,
    successDescription: 'successful',
  })
  .input(z.object({ source_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiExternalPages = os
  .route({
    method: 'GET',
    path: '/ai/external_pages',
    tags: ['AI Content'],
    summary: 'List external pages',
    description:
      'You can retrieve a list of all external pages for a workspace.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
    successDescription: 'successful',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(150),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(ExternalPagesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiExternalPages = os
  .route({
    method: 'POST',
    path: '/ai/external_pages',
    tags: ['AI Content'],
    summary: 'Create an external page (or update an external page by external ID)',
    description:
      'You can create a new external page by sending a POST request to this endpoint. If an external page already exists with the specified source_id and external_id, it will be updated instead.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
    successDescription: 'successful',
  })
  .input(CreateExternalPageRequestSchema)
  .output(ExternalPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiExternalPagesPageId = os
  .route({
    method: 'GET',
    path: '/ai/external_pages/{page_id}',
    tags: ['AI Content'],
    summary: 'Retrieve an external page',
    description:
      'You can retrieve an external page.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
    successDescription: 'successful',
  })
  .input(z.object({ page_id: z.string() }))
  .output(ExternalPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAiExternalPagesPageId = os
  .route({
    method: 'PUT',
    path: '/ai/external_pages/{page_id}',
    tags: ['AI Content'],
    summary: 'Update an external page',
    description:
      'You can update an existing external page (if it was created via the API).\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
    successDescription: 'successful',
  })
  .input(
    z.object({
      page_id: z.string(),
      title: z
        .string()
        .meta({
          description: 'The title of the external page.',
          examples: ['Getting started with...'],
        }),
      html: z
        .string()
        .meta({
          description: 'The body of the external page in HTML.',
          examples: ['<p>Hello world!</p>'],
        }),
      url: z
        .string()
        .meta({
          description:
            "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
          examples: ['https://help.example.com/en/articles/1234-getting-started'],
        })
        .exactOptional(),
      ai_agent_availability: z
        .boolean()
        .meta({
          description: 'Whether the external page should be used to answer questions by AI Agent.',
          examples: [true],
        })
        .exactOptional(),
      ai_copilot_availability: z
        .boolean()
        .meta({
          description:
            'Whether the external page should be used to answer questions by AI Copilot.',
          examples: [true],
        })
        .exactOptional(),
      ai_sales_agent_availability: z
        .boolean()
        .meta({
          description:
            'Whether the external page should be used to answer questions by AI Sales Agent.',
          examples: [true],
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          description:
            'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
          examples: ['en'],
        }),
      source_id: z
        .int()
        .meta({
          description:
            'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
          examples: [1234],
        }),
      external_id: z
        .string()
        .meta({
          description:
            'The identifier for the external page which was given by the source. Must be unique for the source.',
          examples: ['5678'],
        }),
      audience_ids: z
        .array(z.int())
        .nullable()
        .meta({
          description:
            'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
          examples: [[1, 2]],
        })
        .exactOptional(),
    }),
  )
  .output(ExternalPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAiExternalPagesPageId = os
  .route({
    method: 'DELETE',
    path: '/ai/external_pages/{page_id}',
    tags: ['AI Content'],
    summary: 'Delete an external page',
    description:
      'Sending a DELETE request for an external page will remove it from the content library UI and from being used for AI answers.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
    successDescription: 'successful',
  })
  .input(z.object({ page_id: z.string() }))
  .output(ExternalPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiExternalPagesExternalPageIdTags = os
  .route({
    method: 'POST',
    path: '/ai/external_pages/{external_page_id}/tags',
    tags: ['AI Content', 'Tags'],
    summary: 'Add a tag to an external page',
    description:
      "Apply an existing tag to an external page. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission. Pages uploaded as files can't be tagged and return a 404.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n",
    successDescription: 'Tag applied',
  })
  .input(
    z.object({
      external_page_id: z.string(),
      id: z
        .string()
        .meta({
          description: 'The unique identifier of the tag to apply, as given by Intercom.',
          examples: ['7522907'],
        }),
      admin_id: z
        .string()
        .nullable()
        .meta({
          description:
            'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
          examples: ['1234'],
        })
        .exactOptional(),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAiExternalPagesExternalPageIdTagsId = os
  .route({
    method: 'DELETE',
    path: '/ai/external_pages/{external_page_id}/tags/{id}',
    tags: ['AI Content', 'Tags'],
    summary: 'Remove a tag from an external page',
    description:
      "Remove a tag from an external page. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission. Pages uploaded as files can't be tagged and return a 404.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n",
    successDescription: 'Tag removed',
  })
  .input(z.object({ external_page_id: z.string(), id: z.string() }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
