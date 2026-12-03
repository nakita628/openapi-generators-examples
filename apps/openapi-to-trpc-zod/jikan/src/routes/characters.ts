import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CharacterAnimeSchema,
  CharacterFullSchema,
  CharacterMangaSchema,
  CharacterPicturesSchema,
  CharacterSchema,
  CharacterVoiceActorsSchema,
  CharactersSearchQueryOrderbySchema,
  CharactersSearchSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const charactersRouter = t.router({
  getCharactersIdFull: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: CharacterFullSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharactersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: CharacterSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharactersIdAnime: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CharacterAnimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharactersIdManga: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CharacterMangaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharactersIdVoices: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CharacterVoiceActorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharactersIdPictures: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CharacterPicturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharacters: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        q: z.string().exactOptional(),
        order_by: CharactersSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
      }),
    )
    .output(CharactersSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
