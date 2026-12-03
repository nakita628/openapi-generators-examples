import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetadataFilterSchema, SearchResultsResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        scope: z
          .enum(['user_content', 'enterprise_content'])
          .default('user_content')
          .exactOptional(),
        file_extensions: z.array(z.string()).exactOptional(),
        created_at_range: z.array(z.string()).exactOptional(),
        updated_at_range: z.array(z.string()).exactOptional(),
        size_range: z.array(z.int()).exactOptional(),
        owner_user_ids: z.array(z.string()).exactOptional(),
        recent_updater_user_ids: z.array(z.string()).exactOptional(),
        ancestor_folder_ids: z.array(z.string()).exactOptional(),
        content_types: z
          .array(z.enum(['name', 'description', 'file_content', 'comments', 'tags']))
          .exactOptional(),
        type: z.enum(['file', 'folder', 'web_link']).exactOptional(),
        trash_content: z
          .enum(['non_trashed_only', 'trashed_only', 'all_items'])
          .default('non_trashed_only')
          .exactOptional(),
        mdfilters: z.array(MetadataFilterSchema).length(1).exactOptional(),
        sort: z.enum(['modified_at', 'relevance']).default('relevance').exactOptional(),
        direction: z.enum(['DESC', 'ASC']).default('DESC').exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(200n))
          .default(30n)
          .exactOptional(),
        include_recent_shared_links: z.boolean().default(false).exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        deleter_user_ids: z.array(z.string()).exactOptional(),
        deleted_at_range: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SearchResultsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
