import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title of the content snippet.'),
      'json_blocks?': type(type({}))
        .array()
        .describe(
          'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
        ),
      'body_markdown?': type('string').describe(
        'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
      ),
      'locale?': type('string').describe('The locale of the content snippet.'),
      'audience_ids?': type('number.integer[] | null').describe(
        'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
      ),
      'ai_chatbot_availability?': type('boolean').describe(
        'Whether the content snippet should be available for AI Chatbot (Fin).',
      ),
      'ai_copilot_availability?': type('boolean').describe(
        'Whether the content snippet should be available for AI Copilot.',
      ),
      'ai_sales_agent_availability?': type('boolean').describe(
        'Whether the content snippet should be available for AI Sales Agent.',
      ),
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
  .input(type({ id: type('string') }))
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
    type({
      content_snippet_id: type('string'),
      id: type('string').describe(
        'The unique identifier of the tag to apply, as given by Intercom.',
      ),
      'admin_id?': type('string | null').describe(
        'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
      ),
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
    type({ content_snippet_id: type('string'), id: type('string'), 'admin_id?': type('string') }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
