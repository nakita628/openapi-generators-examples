import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PeopleSearchQueryOrderbySchema,
  PeopleSearchSchema,
  PersonAnimeSchema,
  PersonFullSchema,
  PersonMangaSchema,
  PersonPicturesSchema,
  PersonSchema,
  PersonVoiceActingRolesSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeopleIdFull: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: PersonFullSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: PersonSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdAnime: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PersonAnimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdVoices: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PersonVoiceActingRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdManga: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PersonMangaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdPictures: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PersonPicturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeople: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        q: z.string().exactOptional(),
        order_by: PeopleSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
      }),
    )
    .output(PeopleSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
