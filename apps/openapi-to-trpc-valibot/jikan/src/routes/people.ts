import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: PersonFullSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: PersonSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdAnime: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PersonAnimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdVoices: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PersonVoiceActingRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdManga: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PersonMangaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdPictures: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PersonPicturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeople: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          q: v.string(),
          order_by: PeopleSearchQueryOrderbySchema,
          sort: SearchQuerySortSchema,
          letter: v.string(),
        }),
      ),
    )
    .output(PeopleSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
