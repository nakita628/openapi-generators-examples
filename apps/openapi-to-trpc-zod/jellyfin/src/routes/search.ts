import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BaseItemKindSchema, MediaTypeSchema, SearchHintResultSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearchHints: t.procedure
    .input(
      z.object({
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        userId: z.uuid().exactOptional(),
        searchTerm: z.string(),
        includeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        excludeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        mediaTypes: z.array(MediaTypeSchema).exactOptional(),
        parentId: z.uuid().exactOptional(),
        isMovie: z.boolean().exactOptional(),
        isSeries: z.boolean().exactOptional(),
        isNews: z.boolean().exactOptional(),
        isKids: z.boolean().exactOptional(),
        isSports: z.boolean().exactOptional(),
        includePeople: z.boolean().default(true).exactOptional(),
        includeMedia: z.boolean().default(true).exactOptional(),
        includeGenres: z.boolean().default(true).exactOptional(),
        includeStudios: z.boolean().default(true).exactOptional(),
        includeArtists: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(SearchHintResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
