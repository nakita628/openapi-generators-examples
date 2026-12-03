import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ArticleListSchema,
  ArticleSchema,
  ArticleSearchResponseSchema,
  ArticleTranslatedContentSchema,
  ArticleVersionListSchema,
  ArticleVersionSchema,
  CreateArticleRequestSchema,
  DeletedArticleObjectSchema,
  TagSchema,
} from '../components'

export const getArticles = os
  .route({
    method: 'GET',
    path: '/articles',
    tags: ['Articles'],
    summary: 'List all articles',
    description:
      "You can fetch a list of all articles by making a GET request to `https://api.intercom.io/articles`.\n\n> 📘 How are the articles sorted and ordered?\n>\n> Articles will be returned in descending order on the `updated_at` attribute. This means if you need to iterate through results then we'll show the most recently updated articles first.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
    successDescription: 'successful',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ArticleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postArticles = os
  .route({
    method: 'POST',
    path: '/articles',
    tags: ['Articles'],
    summary: 'Create an article',
    description:
      "You can create a new article by making a POST request to `https://api.intercom.io/articles`.\n\n> 📘 Tags are managed separately\n>\n> Tags are returned in article responses but cannot be set in the request body. To add or remove an article's tags, use the `POST /articles/{article_id}/tags` and `DELETE /articles/{article_id}/tags/{id}` endpoints.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
    successDescription: 'article created',
  })
  .input(CreateArticleRequestSchema)
  .output(ArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesArticleId = os
  .route({
    method: 'GET',
    path: '/articles/{article_id}',
    tags: ['Articles'],
    summary: 'Retrieve an article',
    description:
      'You can fetch the details of a single article by making a GET request to `https://api.intercom.io/articles/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'Article found',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putArticlesArticleId = os
  .route({
    method: 'PUT',
    path: '/articles/{article_id}',
    tags: ['Articles'],
    summary: 'Update an article',
    description:
      "You can update the details of a single article by making a PUT request to `https://api.intercom.io/articles/<id>`.\n\n> 📘 Tags are managed separately\n>\n> Tags are returned in article responses but cannot be set in the request body. To add or remove an article's tags, use the `POST /articles/{article_id}/tags` and `DELETE /articles/{article_id}/tags/{id}` endpoints.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
    successDescription: 'successful',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The title of the article. For multilingual articles, this will be the title of the default language's content.",
          ),
          v.metadata({ examples: ['Thanks for everything'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The description of the article. For multilingual articles, this will be the description of the default language's content.",
          ),
          v.metadata({ examples: ['Description of the Article'] }),
        ),
      ),
      body: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
          ),
          v.metadata({ examples: ['<p>This is the body in html</p>'] }),
        ),
      ),
      body_markdown: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
          ),
          v.metadata({ examples: ['## Updated heading\n\nNew content.\n'] }),
        ),
      ),
      author_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
          ),
          v.metadata({ examples: [1295] }),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.picklist(['published', 'draft']),
          v.description(
            "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
          ),
          v.metadata({ examples: ['draft'] }),
        ),
      ),
      parent_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
          ),
          v.metadata({ examples: ['18'] }),
        ),
      ),
      parent_ids: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
          ),
          v.metadata({ examples: [[18, 19]] }),
        ),
      ),
      translated_content: v.optional(ArticleTranslatedContentSchema),
      folder_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The ID of the folder to place this article in, or null to remove it from its folder.',
          ),
          v.metadata({ examples: [6] }),
        ),
      ),
      audience_ids: v.optional(
        v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description(
            'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
          ),
          v.metadata({ examples: [[1, 2]] }),
        ),
      ),
      ai_chatbot_availability: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      ai_copilot_availability: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      ai_sales_agent_availability: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      scheduled_publish_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
          v.metadata({ examples: ['2026-12-31T09:00:00Z'] }),
        ),
      ),
      scheduled_unpublish_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
          v.metadata({ examples: ['2026-12-31T17:00:00Z'] }),
        ),
      ),
    }),
  )
  .output(ArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteArticlesArticleId = os
  .route({
    method: 'DELETE',
    path: '/articles/{article_id}',
    tags: ['Articles'],
    summary: 'Delete an article',
    description:
      'You can delete a single article by making a DELETE request to `https://api.intercom.io/articles/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DeletedArticleObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesIdDraft = os
  .route({
    method: 'GET',
    path: '/articles/{id}/draft',
    tags: ['Articles'],
    summary: 'Retrieve an article draft',
    description:
      "Fetch the staged draft of a published article by making a GET request to\n`https://api.intercom.io/articles/<id>/draft`. The response is the article\nrendered with its draft content, leaving the live article untouched.\n\nA draft exists only when a published article has unpublished changes staged\non top of it. Returns `404` with an empty response body when the article\nhas no staged draft. An article ID that doesn't exist returns a `404` with\nthe standard error body.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
    successDescription: 'Article draft found',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putArticlesIdDraft = os
  .route({
    method: 'PUT',
    path: '/articles/{id}/draft',
    tags: ['Articles'],
    summary: 'Stage an article draft',
    description:
      'Stage changes to a published article as a draft by making a PUT request to\n`https://api.intercom.io/articles/<id>/draft`. The live article remains\nunchanged until the draft is published.\n\nThe article must already be published; staging a draft on an article that\nhas never been published returns `422`. That `422` has the short body\n`{ "errors": [{ "message": "...", "status": 422 }] }`, with no `type`,\n`request_id` or `code`. Other `422` errors use the standard error format.\n\nOnly text content is staged: `title`, `description`, `body` or\n`body_markdown`, and `author_id`, including per-locale values in\n`translated_content`. Any other field in the request body, such as `state`,\n`parent_id`, `folder_id`, `audience_ids`, the AI availability fields or the\nscheduling fields, is still validated but not applied, so the live article is left untouched. The\nscheduling, state and placement notes on the request schema\'s other fields\ndo not apply to this endpoint, because those fields are not applied.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'Draft staged',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The title of the article. For multilingual articles, this will be the title of the default language's content.",
          ),
          v.metadata({ examples: ['Thanks for everything'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The description of the article. For multilingual articles, this will be the description of the default language's content.",
          ),
          v.metadata({ examples: ['Description of the Article'] }),
        ),
      ),
      body: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
          ),
          v.metadata({ examples: ['<p>This is the body in html</p>'] }),
        ),
      ),
      body_markdown: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
          ),
          v.metadata({ examples: ['## Updated heading\n\nNew content.\n'] }),
        ),
      ),
      author_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
          ),
          v.metadata({ examples: [1295] }),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.picklist(['published', 'draft']),
          v.description(
            "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
          ),
          v.metadata({ examples: ['draft'] }),
        ),
      ),
      parent_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
          ),
          v.metadata({ examples: ['18'] }),
        ),
      ),
      parent_ids: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
          ),
          v.metadata({ examples: [[18, 19]] }),
        ),
      ),
      translated_content: v.optional(ArticleTranslatedContentSchema),
      folder_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The ID of the folder to place this article in, or null to remove it from its folder.',
          ),
          v.metadata({ examples: [6] }),
        ),
      ),
      audience_ids: v.optional(
        v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description(
            'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
          ),
          v.metadata({ examples: [[1, 2]] }),
        ),
      ),
      ai_chatbot_availability: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      ai_copilot_availability: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      ai_sales_agent_availability: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      scheduled_publish_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
          v.metadata({ examples: ['2026-12-31T09:00:00Z'] }),
        ),
      ),
      scheduled_unpublish_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
          v.metadata({ examples: ['2026-12-31T17:00:00Z'] }),
        ),
      ),
    }),
  )
  .output(ArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postArticlesIdDraftPublish = os
  .route({
    method: 'POST',
    path: '/articles/{id}/draft/publish',
    tags: ['Articles'],
    summary: 'Publish an article draft',
    description:
      'Publish a staged draft by making a POST request to\n`https://api.intercom.io/articles/<id>/draft/publish`, promoting the draft\ncontent to live.\n\nOn a single-language workspace no body is required. On a multilingual\nworkspace you must list which locales to publish via the `locales` array;\nomitting it returns `422`. Returns `422` when there is no staged draft to\npublish, or when a requested locale has no pending changes.\n\nThe `422` for no staged draft has the short body\n`{ "errors": [{ "message": "...", "status": 422 }] }`, with no `type`,\n`request_id` or `code`. The other `422` errors use the standard error format.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'Draft published',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      locales: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
          ),
          v.metadata({ examples: [['en', 'fr']] }),
        ),
      ),
      author_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
          ),
          v.metadata({ examples: [1295] }),
        ),
      ),
    }),
  )
  .output(ArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postArticlesArticleIdTags = os
  .route({
    method: 'POST',
    path: '/articles/{article_id}/tags',
    tags: ['Articles', 'Tags'],
    summary: 'Add a tag to an article',
    description:
      'Apply an existing tag to an article. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'Tag applied',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the tag to apply, as given by Intercom.'),
        v.metadata({ examples: ['7522907'] }),
      ),
      admin_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
          ),
          v.metadata({ examples: ['1234'] }),
        ),
      ),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteArticlesArticleIdTagsId = os
  .route({
    method: 'DELETE',
    path: '/articles/{article_id}/tags/{id}',
    tags: ['Articles', 'Tags'],
    summary: 'Remove a tag from an article',
    description:
      'Remove a tag from an article. Returns the tag that was removed, with null\n`applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'Tag removed',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id: v.string(),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesArticleIdVersions = os
  .route({
    method: 'GET',
    path: '/articles/{article_id}/versions',
    tags: ['Articles'],
    summary: 'List article versions',
    description:
      "Fetch the version history of an article by making a GET request to\n`https://api.intercom.io/articles/<article_id>/versions`. Versions are\nreturned newest-first as a paginated list of metadata. Use\n`GET /articles/{article_id}/versions/{id}` to retrieve a single version\nwith its full content.\n\nA `404` has an empty response body, whether the article or its content\nisn't found.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
    successDescription: 'Versions found',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      locale: v.optional(v.string()),
    }),
  )
  .output(ArticleVersionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesArticleIdVersionsId = os
  .route({
    method: 'GET',
    path: '/articles/{article_id}/versions/{id}',
    tags: ['Articles'],
    summary: 'Retrieve an article version',
    description:
      "Fetch a single prior version of an article, including its body content,\nby making a GET request to\n`https://api.intercom.io/articles/<article_id>/versions/<id>`. Returns\nthe version's full content; the live article remains untouched.\n\nA `404` has an empty response body, whether the article, its content or\nthe version isn't found.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
    successDescription: 'Version found',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id: v.string(),
      locale: v.optional(v.string()),
    }),
  )
  .output(ArticleVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesSearch = os
  .route({
    method: 'GET',
    path: '/articles/search',
    tags: ['Articles'],
    summary: 'Search for articles',
    description:
      'You can search for articles by making a GET request to `https://api.intercom.io/articles/search`.\n\nIf no articles match the search, `data` is an empty array rather than an object.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
    successDescription: 'Search successful',
  })
  .input(
    v.object({
      phrase: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
      state: v.optional(v.optional(v.picklist(['published', 'draft', 'all']), 'published')),
      help_center_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      highlight: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ArticleSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
