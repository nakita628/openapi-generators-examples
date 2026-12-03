import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MetadataFilterSchema,
  SearchResultsSchema,
  SearchResultsWithSharedLinksSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        scope: v.optional(v.picklist(['user_content', 'enterprise_content']), 'user_content'),
        file_extensions: v.optional(v.array(v.string())),
        created_at_range: v.optional(v.array(v.string())),
        updated_at_range: v.optional(v.array(v.string())),
        size_range: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        owner_user_ids: v.optional(v.array(v.string())),
        recent_updater_user_ids: v.optional(v.array(v.string())),
        ancestor_folder_ids: v.optional(v.array(v.string())),
        content_types: v.optional(
          v.array(v.picklist(['name', 'description', 'file_content', 'comments', 'tag'])),
        ),
        type: v.optional(v.picklist(['file', 'folder', 'web_link'])),
        trash_content: v.optional(
          v.picklist(['non_trashed_only', 'trashed_only']),
          'non_trashed_only',
        ),
        mdfilters: v.optional(
          v.pipe(
            v.pipe(v.array(MetadataFilterSchema), v.length(1)),
            v.description(
              'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
            ),
          ),
        ),
        sort: v.optional(v.picklist(['modified_at', 'relevance']), 'relevance'),
        direction: v.optional(v.picklist(['DESC', 'ASC']), 'DESC'),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(200n),
          ),
          30n,
        ),
        include_recent_shared_links: v.optional(v.boolean(), false),
        fields: v.optional(v.array(v.string())),
        offset: v.optional(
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
          0n,
        ),
      }),
    )
    .output(v.union([SearchResultsSchema, SearchResultsWithSharedLinksSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
