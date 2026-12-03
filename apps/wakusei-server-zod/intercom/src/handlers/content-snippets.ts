import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ContentSnippetCreateRequestSchema,
  ContentSnippetListSchema,
  ContentSnippetSchema,
  TagSchema,
} from '../components'

export const getContentSnippets = os
  .route({
    method: 'GET',
    path: '/content_snippets',
    tags: ['Content Snippets'],
    summary: 'List all content snippets',
    description:
      'You can fetch a list of all content snippets for a workspace.\n\nRequires the `read_content_snippets` or `read_write_content_snippets` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
    }),
  )
  .output(ContentSnippetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContentSnippets = os
  .route({
    method: 'POST',
    path: '/content_snippets',
    tags: ['Content Snippets'],
    summary: 'Create a content snippet',
    description:
      'You can create a new content snippet.\n\n`title` is listed as required, but a missing, `null` or empty `title` is accepted and the snippet is created with a blank title. When `json_blocks` is omitted or `null` and `body_markdown` is omitted or blank, the snippet is created with a single empty paragraph.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
    successStatus: 201,
    successDescription: 'Content snippet created',
  })
  .input(ContentSnippetCreateRequestSchema)
  .output(ContentSnippetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContentSnippetsId = os
  .route({
    method: 'GET',
    path: '/content_snippets/{id}',
    tags: ['Content Snippets'],
    summary: 'Retrieve a content snippet',
    description:
      'You can fetch a single content snippet by its id.\n\nRequires the `read_content_snippets` or `read_write_content_snippets` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.string().meta({ examples: ['123'] }) }))
  .output(ContentSnippetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContentSnippetsId = os
  .route({
    method: 'PUT',
    path: '/content_snippets/{id}',
    tags: ['Content Snippets'],
    summary: 'Update a content snippet',
    description:
      'You can update an existing content snippet.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
    successDescription: 'Content snippet updated',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['123'] }),
      title: z
        .string()
        .max(255)
        .meta({
          description: 'The title of the content snippet.',
          examples: ['How to reset your password'],
        })
        .exactOptional(),
      json_blocks: z
        .array(z.object({}))
        .meta({
          description:
            'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
          examples: [
            [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
          ],
        })
        .exactOptional(),
      body_markdown: z
        .string()
        .meta({
          description:
            'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
          examples: ['## Updated heading\n\nNew content.\n'],
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({ description: 'The locale of the content snippet.', examples: ['en'] })
        .exactOptional(),
      audience_ids: z
        .array(z.int())
        .nullable()
        .meta({
          description:
            'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
          examples: [[1, 2]],
        })
        .exactOptional(),
      ai_chatbot_availability: z
        .boolean()
        .meta({
          description: 'Whether the content snippet should be available for AI Chatbot (Fin).',
          examples: [true],
        })
        .exactOptional(),
      ai_copilot_availability: z
        .boolean()
        .meta({
          description: 'Whether the content snippet should be available for AI Copilot.',
          examples: [true],
        })
        .exactOptional(),
      ai_sales_agent_availability: z
        .boolean()
        .meta({
          description: 'Whether the content snippet should be available for AI Sales Agent.',
          examples: [true],
        })
        .exactOptional(),
    }),
  )
  .output(ContentSnippetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContentSnippetsId = os
  .route({
    method: 'DELETE',
    path: '/content_snippets/{id}',
    tags: ['Content Snippets'],
    summary: 'Delete a content snippet',
    description:
      'You can delete a single content snippet by its id.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
    successStatus: 204,
    successDescription: 'Content snippet deleted',
  })
  .input(z.object({ id: z.string().meta({ examples: ['123'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContentSnippetsContentSnippetIdTags = os
  .route({
    method: 'POST',
    path: '/content_snippets/{content_snippet_id}/tags',
    tags: ['Content Snippets', 'Tags'],
    summary: 'Add a tag to a content snippet',
    description:
      'Apply an existing tag to a content snippet. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
    successDescription: 'Tag applied',
  })
  .input(
    z.object({
      content_snippet_id: z.string(),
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
            'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
          examples: ['1234'],
        })
        .exactOptional(),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContentSnippetsContentSnippetIdTagsId = os
  .route({
    method: 'DELETE',
    path: '/content_snippets/{content_snippet_id}/tags/{id}',
    tags: ['Content Snippets', 'Tags'],
    summary: 'Remove a tag from a content snippet',
    description:
      'Remove a tag from a content snippet. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
    successDescription: 'Tag removed',
  })
  .input(
    z.object({
      content_snippet_id: z.string(),
      id: z.string(),
      admin_id: z.string().exactOptional(),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
