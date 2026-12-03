import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MetadataFilterSchema,
  SearchResultsSchema,
  SearchResultsWithSharedLinksSchema,
} from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['Search'],
    summary: 'Search for content',
    description:
      'Searches for files, folders, web links, and shared files across the\nusers content or across the entire enterprise.',
    successDescription:
      'Returns a collection of search results. If there are no matching\nsearch results, the `entries` array will be empty.',
  })
  .input(
    z.object({
      query: z.string().exactOptional(),
      scope: z.enum(['user_content', 'enterprise_content']).default('user_content').exactOptional(),
      file_extensions: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      created_at_range: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      updated_at_range: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      size_range: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
      owner_user_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      recent_updater_user_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      ancestor_folder_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      content_types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['name', 'description', 'file_content', 'comments', 'tag'])),
          ),
        )
        .exactOptional(),
      type: z.enum(['file', 'folder', 'web_link']).exactOptional(),
      trash_content: z
        .enum(['non_trashed_only', 'trashed_only'])
        .default('non_trashed_only')
        .exactOptional(),
      mdfilters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MetadataFilterSchema).length(1),
        )
        .meta({
          description:
            'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
        })
        .exactOptional(),
      sort: z.enum(['modified_at', 'relevance']).default('relevance').exactOptional(),
      direction: z.enum(['DESC', 'ASC']).default('DESC').exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(200n)).default(30n).exactOptional(),
      include_recent_shared_links: z.stringbool().default(false).exactOptional(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  )
  .output(z.xor([SearchResultsSchema, SearchResultsWithSharedLinksSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
