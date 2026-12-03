import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputStringSchema,
  BatchInputTagSchema,
  BatchResponseTagSchema,
  CollectionResponseWithTotalTagForwardPagingSchema,
  CursorPagedResultBlogAuthorLongSchema,
  CursorPagedResultBlogPostLongSchema,
  CursorPagedResultTagLongSchema,
  DetachFromLangGroupRequestVNextSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  TagCloneRequestVNextSchema,
  TagSchema,
  UpdateLanguagesRequestVNextSchema,
} from '../components'

export const getCmsBlogs202609AuthorsCursor = os
  .route({
    method: 'GET',
    path: '/cms/blogs/2026-09/authors/cursor',
    tags: ['Basic'],
    summary: 'List Authors',
    description:
      'Retrieve a list of blog authors using cursor-based pagination. This endpoint allows filtering by creation and update timestamps, sorting, and limiting the number of results per page. It is useful for managing and displaying blog authors in a paginated format.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      sort: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CursorPagedResultBlogAuthorLongSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsBlogs202609AuthorsCursorQuery = os
  .route({
    method: 'GET',
    path: '/cms/blogs/2026-09/authors/cursor/query',
    tags: ['Basic'],
    summary: 'Query authors',
    description:
      'Retrieve a list of blog authors using various filters and sorting options. This endpoint supports pagination and allows filtering by creation and update timestamps. It is useful for fetching specific authors based on their creation or update dates, or for retrieving archived authors.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      sort: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CursorPagedResultBlogAuthorLongSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsBlogs202609PostsCursor = os
  .route({
    method: 'GET',
    path: '/cms/blogs/2026-09/posts/cursor',
    tags: ['Basic'],
    summary: 'List posts',
    description:
      'Retrieve a list of blog posts using cursor-based pagination. This endpoint allows filtering by creation and update timestamps, sorting, and limiting the number of results per page. It is useful for fetching large sets of blog posts efficiently.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      sort: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CursorPagedResultBlogPostLongSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsBlogs202609PostsCursorQuery = os
  .route({
    method: 'GET',
    path: '/cms/blogs/2026-09/posts/cursor/query',
    tags: ['Basic'],
    summary: 'Query Posts',
    description:
      'Retrieve a list of blog posts using various filters and sorting options. This endpoint supports pagination and allows you to filter posts based on creation or update times, sort them, and specify properties to include in the response. It can also include archived posts if specified.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      sort: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CursorPagedResultBlogPostLongSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsBlogs202609Tags = os
  .route({
    method: 'GET',
    path: '/cms/blogs/2026-09/tags',
    tags: ['Basic'],
    summary: 'Get all Blog Tags',
    description:
      'Get the list of blog tags. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.\n',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      sort: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CollectionResponseWithTotalTagForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogs202609Tags = os
  .route({
    method: 'POST',
    path: '/cms/blogs/2026-09/tags',
    tags: ['Basic'],
    summary: 'Create a new Blog Tag',
    description: 'Create a new Blog Tag.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(TagSchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogs202609TagsBatchArchive = os
  .route({
    method: 'POST',
    path: '/cms/blogs/2026-09/tags/batch/archive',
    tags: ['Batch'],
    summary: 'Delete a batch of Blog Tags',
    description: 'Delete the Blog Tag objects identified in the request body.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogs202609TagsBatchCreate = os
  .route({
    method: 'POST',
    path: '/cms/blogs/2026-09/tags/batch/create',
    tags: ['Batch'],
    summary: 'Create a batch of Blog Tags',
    description: 'Create the Blog Tag objects detailed in the request body.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(BatchInputTagSchema)
  .output(BatchResponseTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogs202609TagsBatchRead = os
  .route({
    method: 'POST',
    path: '/cms/blogs/2026-09/tags/batch/read',
    tags: ['Batch'],
    summary: 'Retrieve a batch of Blog Tags',
    description: 'Retrieve the Blog Tag objects identified in the request body.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      inputs: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('Strings to input.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(BatchResponseTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogs202609TagsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/cms/blogs/2026-09/tags/batch/update',
    tags: ['Batch'],
    summary: 'Update a batch of Blog Tags',
    description: 'Update the Blog Tag objects identified in the request body.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      inputs: v.pipe(
        v.array(v.pipe(v.partial(v.object({})), v.metadata({ examples: [null] }))),
        v.description('JSON nodes to input.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(BatchResponseTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsBlogs202609TagsCursor = os
  .route({
    method: 'GET',
    path: '/cms/blogs/2026-09/tags/cursor',
    tags: ['Basic'],
    summary: 'List Tags',
    description:
      'Retrieve a list of blog tags from your HubSpot account. This endpoint supports filtering by creation and update timestamps, sorting, and pagination. It is useful for managing and organizing tags associated with blog posts.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      sort: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CursorPagedResultTagLongSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsBlogs202609TagsCursorQuery = os
  .route({
    method: 'GET',
    path: '/cms/blogs/2026-09/tags/cursor/query',
    tags: ['Basic'],
    summary: 'Query Tags',
    description:
      'Retrieve a list of blog tags with various filtering and sorting options. This endpoint supports pagination and can return archived tags if specified. Use this endpoint to manage and organize your blog tags effectively.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      sort: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(CursorPagedResultTagLongSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogs202609TagsMultiLanguageAttachToLangGroup = os
  .route({
    method: 'POST',
    path: '/cms/blogs/2026-09/tags/multi-language/attach-to-lang-group',
    tags: ['Multi-language'],
    summary: 'Attach a Blog Tag to a multi-language group',
    description: 'Attach a Blog Tag to a multi-language group.',
    successStatus: 201,
  })
  .input(AttachToLangPrimaryRequestVNextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogs202609TagsMultiLanguageCreateLanguageVariation = os
  .route({
    method: 'POST',
    path: '/cms/blogs/2026-09/tags/multi-language/create-language-variation',
    tags: ['Multi-language'],
    summary: 'Create a new language variation',
    description: 'Create a new language variation from an existing Blog Tag',
    successDescription: 'successful operation',
  })
  .input(TagCloneRequestVNextSchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogs202609TagsMultiLanguageDetachFromLangGroup = os
  .route({
    method: 'POST',
    path: '/cms/blogs/2026-09/tags/multi-language/detach-from-lang-group',
    tags: ['Multi-language'],
    summary: 'Detach a Blog Tag from a multi-language group',
    description: 'Detach a Blog Tag from a multi-language group.',
    successStatus: 201,
  })
  .input(DetachFromLangGroupRequestVNextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCmsBlogs202609TagsMultiLanguageSetNewLangPrimary = os
  .route({
    method: 'PUT',
    path: '/cms/blogs/2026-09/tags/multi-language/set-new-lang-primary',
    tags: ['Multi-language'],
    summary: 'Set a new primary language',
    description: 'Set a Blog Tag as the primary language of a multi-language group.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(SetNewLanguagePrimaryRequestVNextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCmsBlogs202609TagsMultiLanguageUpdateLanguages = os
  .route({
    method: 'POST',
    path: '/cms/blogs/2026-09/tags/multi-language/update-languages',
    tags: ['Multi-language'],
    summary: 'Update languages of multi-language group',
    description: 'Explicitly set new languages for each Blog Tag in a multi-language group.',
    successStatus: 201,
  })
  .input(UpdateLanguagesRequestVNextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsBlogs202609TagsObjectId = os
  .route({
    method: 'GET',
    path: '/cms/blogs/2026-09/tags/{objectId}',
    tags: ['Basic'],
    summary: 'Retrieve a Blog Tag',
    description: 'Retrieve the Blog Tag object identified by the id in the path.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCmsBlogs202609TagsObjectId = os
  .route({
    method: 'DELETE',
    path: '/cms/blogs/2026-09/tags/{objectId}',
    tags: ['Basic'],
    summary: 'Delete a Blog Tag',
    description: 'Delete the Blog Tag object identified by the id in the path.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCmsBlogs202609TagsObjectId = os
  .route({
    method: 'PATCH',
    path: '/cms/blogs/2026-09/tags/{objectId}',
    tags: ['Basic'],
    summary: 'Update a Blog Tag',
    description:
      'Sparse updates a single Blog Tag object identified by the id in the path.\nAll the column values need not be specified. Only the that need to be modified can be specified.\n',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp (ISO8601 format) when this Blog Tag was created.'),
        v.metadata({ examples: [null] }),
      ),
      deletedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp (ISO8601 format) when this Blog Tag was deleted.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique ID of the Blog Tag.'),
        v.metadata({ examples: [null] }),
      ),
      language: v.pipe(
        v.picklist([
          'aa',
          'ab',
          'ae',
          'af',
          'af-na',
          'af-za',
          'agq',
          'agq-cm',
          'ak',
          'ak-gh',
          'am',
          'am-et',
          'an',
          'ann',
          'ann-ng',
          'ar',
          'ar-001',
          'ar-ae',
          'ar-bh',
          'ar-dj',
          'ar-dz',
          'ar-eg',
          'ar-eh',
          'ar-er',
          'ar-il',
          'ar-iq',
          'ar-jo',
          'ar-km',
          'ar-kw',
          'ar-lb',
          'ar-ly',
          'ar-ma',
          'ar-mr',
          'ar-om',
          'ar-ps',
          'ar-qa',
          'ar-sa',
          'ar-sd',
          'ar-so',
          'ar-ss',
          'ar-sy',
          'ar-td',
          'ar-tn',
          'ar-ye',
          'as',
          'as-in',
          'asa',
          'asa-tz',
          'ast',
          'ast-es',
          'av',
          'ay',
          'az',
          'az-az',
          'ba',
          'bal',
          'bal-pk',
          'bas',
          'bas-cm',
          'be',
          'be-by',
          'bem',
          'bem-zm',
          'bez',
          'bez-tz',
          'bg',
          'bg-bg',
          'bgc',
          'bgc-in',
          'bho',
          'bho-in',
          'bi',
          'blo',
          'blo-bj',
          'bm',
          'bm-ml',
          'bn',
          'bn-bd',
          'bn-in',
          'bo',
          'bo-cn',
          'bo-in',
          'br',
          'br-fr',
          'brx',
          'brx-in',
          'bs',
          'bs-ba',
          'ca',
          'ca-ad',
          'ca-es',
          'ca-fr',
          'ca-it',
          'ccp',
          'ccp-bd',
          'ccp-in',
          'ce',
          'ce-ru',
          'ceb',
          'ceb-ph',
          'cgg',
          'cgg-ug',
          'ch',
          'chr',
          'chr-us',
          'ckb',
          'ckb-iq',
          'ckb-ir',
          'co',
          'cr',
          'cs',
          'cs-cz',
          'csw',
          'csw-ca',
          'cu',
          'cu-ru',
          'cv',
          'cv-ru',
          'cy',
          'cy-gb',
          'da',
          'da-dk',
          'da-gl',
          'dav',
          'dav-ke',
          'de',
          'de-at',
          'de-be',
          'de-ch',
          'de-de',
          'de-gr',
          'de-it',
          'de-li',
          'de-lu',
          'dje',
          'dje-ne',
          'doi',
          'doi-in',
          'dsb',
          'dsb-de',
          'dua',
          'dua-cm',
          'dv',
          'dyo',
          'dyo-sn',
          'dz',
          'dz-bt',
          'ebu',
          'ebu-ke',
          'ee',
          'ee-gh',
          'ee-tg',
          'el',
          'el-cy',
          'el-gr',
          'en',
          'en-001',
          'en-150',
          'en-ae',
          'en-ag',
          'en-ai',
          'en-as',
          'en-at',
          'en-au',
          'en-bb',
          'en-be',
          'en-bi',
          'en-bm',
          'en-bs',
          'en-bw',
          'en-bz',
          'en-ca',
          'en-cc',
          'en-ch',
          'en-ck',
          'en-cm',
          'en-cn',
          'en-cx',
          'en-cy',
          'en-cz',
          'en-de',
          'en-dg',
          'en-dk',
          'en-dm',
          'en-ee',
          'en-eg',
          'en-er',
          'en-es',
          'en-fi',
          'en-fj',
          'en-fk',
          'en-fm',
          'en-fr',
          'en-gb',
          'en-gd',
          'en-gg',
          'en-gh',
          'en-gi',
          'en-gm',
          'en-gs',
          'en-gu',
          'en-gy',
          'en-hk',
          'en-hu',
          'en-id',
          'en-ie',
          'en-il',
          'en-im',
          'en-in',
          'en-io',
          'en-it',
          'en-je',
          'en-jm',
          'en-ke',
          'en-ki',
          'en-kn',
          'en-ky',
          'en-lc',
          'en-lr',
          'en-ls',
          'en-lu',
          'en-mg',
          'en-mh',
          'en-mo',
          'en-mp',
          'en-ms',
          'en-mt',
          'en-mu',
          'en-mv',
          'en-mw',
          'en-mx',
          'en-my',
          'en-na',
          'en-nf',
          'en-ng',
          'en-nl',
          'en-no',
          'en-nr',
          'en-nu',
          'en-nz',
          'en-pg',
          'en-ph',
          'en-pk',
          'en-pl',
          'en-pn',
          'en-pr',
          'en-pt',
          'en-pw',
          'en-ro',
          'en-rw',
          'en-sb',
          'en-sc',
          'en-sd',
          'en-se',
          'en-sg',
          'en-sh',
          'en-si',
          'en-sk',
          'en-sl',
          'en-ss',
          'en-sx',
          'en-sz',
          'en-tc',
          'en-th',
          'en-tk',
          'en-tn',
          'en-to',
          'en-tt',
          'en-tv',
          'en-tz',
          'en-ug',
          'en-um',
          'en-us',
          'en-vc',
          'en-vg',
          'en-vi',
          'en-vn',
          'en-vu',
          'en-ws',
          'en-za',
          'en-zm',
          'en-zw',
          'eo',
          'eo-001',
          'es',
          'es-419',
          'es-ar',
          'es-bo',
          'es-br',
          'es-bz',
          'es-cl',
          'es-co',
          'es-cr',
          'es-cu',
          'es-do',
          'es-ea',
          'es-ec',
          'es-es',
          'es-gq',
          'es-gt',
          'es-hn',
          'es-ic',
          'es-mx',
          'es-ni',
          'es-pa',
          'es-pe',
          'es-ph',
          'es-pr',
          'es-py',
          'es-sv',
          'es-us',
          'es-uy',
          'es-ve',
          'et',
          'et-ee',
          'eu',
          'eu-es',
          'ewo',
          'ewo-cm',
          'fa',
          'fa-af',
          'fa-ir',
          'ff',
          'ff-bf',
          'ff-cm',
          'ff-gh',
          'ff-gm',
          'ff-gn',
          'ff-gw',
          'ff-lr',
          'ff-mr',
          'ff-ne',
          'ff-ng',
          'ff-sl',
          'ff-sn',
          'fi',
          'fi-fi',
          'fil',
          'fil-ph',
          'fj',
          'fo',
          'fo-dk',
          'fo-fo',
          'fr',
          'fr-be',
          'fr-bf',
          'fr-bi',
          'fr-bj',
          'fr-bl',
          'fr-ca',
          'fr-cd',
          'fr-cf',
          'fr-cg',
          'fr-ch',
          'fr-ci',
          'fr-cm',
          'fr-dj',
          'fr-dz',
          'fr-fr',
          'fr-ga',
          'fr-gf',
          'fr-gn',
          'fr-gp',
          'fr-gq',
          'fr-ht',
          'fr-km',
          'fr-lu',
          'fr-ma',
          'fr-mc',
          'fr-mf',
          'fr-mg',
          'fr-ml',
          'fr-mq',
          'fr-mr',
          'fr-mu',
          'fr-nc',
          'fr-ne',
          'fr-pf',
          'fr-pm',
          'fr-re',
          'fr-rw',
          'fr-sc',
          'fr-sn',
          'fr-sy',
          'fr-td',
          'fr-tg',
          'fr-tn',
          'fr-vu',
          'fr-wf',
          'fr-yt',
          'frr',
          'frr-de',
          'fur',
          'fur-it',
          'fy',
          'fy-nl',
          'ga',
          'ga-gb',
          'ga-ie',
          'gaa',
          'gaa-gh',
          'gd',
          'gd-gb',
          'gl',
          'gl-es',
          'gn',
          'gsw',
          'gsw-ch',
          'gsw-fr',
          'gsw-li',
          'gu',
          'gu-in',
          'guz',
          'guz-ke',
          'gv',
          'gv-im',
          'ha',
          'ha-gh',
          'ha-ne',
          'ha-ng',
          'haw',
          'haw-us',
          'he',
          'he-il',
          'hi',
          'hi-in',
          'hmn',
          'ho',
          'hr',
          'hr-ba',
          'hr-hr',
          'hsb',
          'hsb-de',
          'ht',
          'ht-ht',
          'hu',
          'hu-hu',
          'hy',
          'hy-am',
          'hz',
          'ia',
          'ia-001',
          'id',
          'id-id',
          'ie',
          'ie-ee',
          'ig',
          'ig-ng',
          'ii',
          'ii-cn',
          'ik',
          'io',
          'is',
          'is-is',
          'it',
          'it-ch',
          'it-it',
          'it-sm',
          'it-va',
          'iu',
          'ja',
          'ja-jp',
          'jgo',
          'jgo-cm',
          'jmc',
          'jmc-tz',
          'jv',
          'jv-id',
          'ka',
          'ka-ge',
          'kab',
          'kab-dz',
          'kam',
          'kam-ke',
          'kar',
          'kde',
          'kde-tz',
          'kea',
          'kea-cv',
          'kg',
          'kgp',
          'kgp-br',
          'kh',
          'khq',
          'khq-ml',
          'ki',
          'ki-ke',
          'kj',
          'kk',
          'kk-kz',
          'kkj',
          'kkj-cm',
          'kl',
          'kl-gl',
          'kln',
          'kln-ke',
          'km',
          'km-kh',
          'kn',
          'kn-in',
          'ko',
          'ko-cn',
          'ko-kp',
          'ko-kr',
          'kok',
          'kok-in',
          'kr',
          'ks',
          'ks-in',
          'ksb',
          'ksb-tz',
          'ksf',
          'ksf-cm',
          'ksh',
          'ksh-de',
          'ku',
          'ku-tr',
          'kv',
          'kw',
          'kw-gb',
          'kxv',
          'kxv-in',
          'ky',
          'ky-kg',
          'la',
          'lag',
          'lag-tz',
          'lb',
          'lb-lu',
          'lg',
          'lg-ug',
          'li',
          'lij',
          'lij-it',
          'lkt',
          'lkt-us',
          'lmo',
          'lmo-it',
          'ln',
          'ln-ao',
          'ln-cd',
          'ln-cf',
          'ln-cg',
          'lo',
          'lo-la',
          'lrc',
          'lrc-iq',
          'lrc-ir',
          'lt',
          'lt-lt',
          'lu',
          'lu-cd',
          'luo',
          'luo-ke',
          'luy',
          'luy-ke',
          'lv',
          'lv-lv',
          'mai',
          'mai-in',
          'mas',
          'mas-ke',
          'mas-tz',
          'mdf',
          'mdf-ru',
          'mer',
          'mer-ke',
          'mfe',
          'mfe-mu',
          'mg',
          'mg-mg',
          'mgh',
          'mgh-mz',
          'mgo',
          'mgo-cm',
          'mh',
          'mi',
          'mi-nz',
          'mk',
          'mk-mk',
          'ml',
          'ml-in',
          'mn',
          'mn-mn',
          'mni',
          'mni-in',
          'mr',
          'mr-in',
          'ms',
          'ms-bn',
          'ms-id',
          'ms-my',
          'ms-sg',
          'mt',
          'mt-mt',
          'mua',
          'mua-cm',
          'my',
          'my-mm',
          'mzn',
          'mzn-ir',
          'na',
          'naq',
          'naq-na',
          'nb',
          'nb-no',
          'nb-sj',
          'nd',
          'nd-zw',
          'nds',
          'nds-de',
          'nds-nl',
          'ne',
          'ne-in',
          'ne-np',
          'ng',
          'nl',
          'nl-aw',
          'nl-be',
          'nl-bq',
          'nl-ch',
          'nl-cw',
          'nl-lu',
          'nl-nl',
          'nl-sr',
          'nl-sx',
          'nmg',
          'nmg-cm',
          'nn',
          'nn-no',
          'nnh',
          'nnh-cm',
          'no',
          'no-no',
          'nqo',
          'nqo-gn',
          'nr',
          'nso',
          'nso-za',
          'nus',
          'nus-ss',
          'nv',
          'ny',
          'nyn',
          'nyn-ug',
          'oc',
          'oc-es',
          'oc-fr',
          'oj',
          'om',
          'om-et',
          'om-ke',
          'or',
          'or-in',
          'os',
          'os-ge',
          'os-ru',
          'pa',
          'pa-in',
          'pa-pk',
          'pcm',
          'pcm-ng',
          'pi',
          'pis',
          'pis-sb',
          'pl',
          'pl-pl',
          'prg',
          'prg-001',
          'ps',
          'ps-af',
          'ps-pk',
          'pt',
          'pt-ao',
          'pt-br',
          'pt-ch',
          'pt-cv',
          'pt-gq',
          'pt-gw',
          'pt-lu',
          'pt-mo',
          'pt-mz',
          'pt-pt',
          'pt-st',
          'pt-tl',
          'qu',
          'qu-bo',
          'qu-ec',
          'qu-pe',
          'raj',
          'raj-in',
          'rm',
          'rm-ch',
          'rn',
          'rn-bi',
          'ro',
          'ro-md',
          'ro-ro',
          'rof',
          'rof-tz',
          'ru',
          'ru-by',
          'ru-kg',
          'ru-kz',
          'ru-md',
          'ru-ru',
          'ru-ua',
          'rw',
          'rw-rw',
          'rwk',
          'rwk-tz',
          'sa',
          'sa-in',
          'sah',
          'sah-ru',
          'saq',
          'saq-ke',
          'sat',
          'sat-in',
          'sbp',
          'sbp-tz',
          'sc',
          'sc-it',
          'sd',
          'sd-in',
          'sd-pk',
          'se',
          'se-fi',
          'se-no',
          'se-se',
          'seh',
          'seh-mz',
          'ses',
          'ses-ml',
          'sg',
          'sg-cf',
          'shi',
          'shi-ma',
          'si',
          'si-lk',
          'sk',
          'sk-sk',
          'sl',
          'sl-si',
          'sm',
          'smn',
          'smn-fi',
          'sms',
          'sms-fi',
          'sn',
          'sn-zw',
          'so',
          'so-dj',
          'so-et',
          'so-ke',
          'so-so',
          'sq',
          'sq-al',
          'sq-mk',
          'sq-xk',
          'sr',
          'sr-ba',
          'sr-cs',
          'sr-me',
          'sr-rs',
          'sr-xk',
          'ss',
          'st',
          'st-ls',
          'st-za',
          'su',
          'su-id',
          'sv',
          'sv-ax',
          'sv-fi',
          'sv-se',
          'sw',
          'sw-cd',
          'sw-ke',
          'sw-tz',
          'sw-ug',
          'sy',
          'syr',
          'syr-iq',
          'syr-sy',
          'szl',
          'szl-pl',
          'ta',
          'ta-in',
          'ta-lk',
          'ta-my',
          'ta-sg',
          'te',
          'te-in',
          'teo',
          'teo-ke',
          'teo-ug',
          'tg',
          'tg-tj',
          'th',
          'th-th',
          'ti',
          'ti-er',
          'ti-et',
          'tk',
          'tk-tm',
          'tl',
          'tn',
          'tn-bw',
          'tn-za',
          'to',
          'to-to',
          'tok',
          'tok-001',
          'tr',
          'tr-cy',
          'tr-tr',
          'ts',
          'tt',
          'tt-ru',
          'tw',
          'twq',
          'twq-ne',
          'ty',
          'tzm',
          'tzm-ma',
          'ug',
          'ug-cn',
          'uk',
          'uk-ua',
          'ur',
          'ur-in',
          'ur-pk',
          'uz',
          'uz-af',
          'uz-uz',
          'vai',
          'vai-lr',
          've',
          'vec',
          'vec-it',
          'vi',
          'vi-vn',
          'vmw',
          'vmw-mz',
          'vo',
          'vo-001',
          'vun',
          'vun-tz',
          'wa',
          'wae',
          'wae-ch',
          'wo',
          'wo-sn',
          'xh',
          'xh-za',
          'xnr',
          'xnr-in',
          'xog',
          'xog-ug',
          'yav',
          'yav-cm',
          'yi',
          'yi-001',
          'yi-ua',
          'yo',
          'yo-bj',
          'yo-ng',
          'yrl',
          'yrl-br',
          'yrl-co',
          'yrl-ve',
          'yue',
          'yue-cn',
          'yue-hk',
          'yue-mo',
          'za',
          'za-cn',
          'zgh',
          'zgh-ma',
          'zh',
          'zh-cn',
          'zh-hans',
          'zh-hant',
          'zh-hk',
          'zh-mo',
          'zh-my',
          'zh-sg',
          'zh-tw',
          'zu',
          'zu-za',
        ]),
        v.description('The explicitly defined ISO 639 language code of the tag.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the tag.'),
        v.metadata({ examples: [null] }),
      ),
      slug: v.pipe(
        v.string(),
        v.description('A URL-friendly version of the tag name, typically used in web addresses.'),
        v.metadata({ examples: [null] }),
      ),
      translatedFromId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the primary tag this object was translated from.'),
        v.metadata({ examples: [null] }),
      ),
      updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp (ISO8601 format) when this Blog Tag was updated.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
