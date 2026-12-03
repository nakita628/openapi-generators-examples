import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AnimeSchema,
  CharacterSchema,
  MangaSchema,
  PersonSchema,
  UserProfileSchema,
} from '../components'

const t = initTRPC.create()

export const randomRouter = t.router({
  getRandomAnime: t.procedure.output(v.partial(v.object({ data: AnimeSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRandomManga: t.procedure.output(v.partial(v.object({ data: MangaSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRandomCharacters: t.procedure
    .output(v.partial(v.object({ data: CharacterSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRandomPeople: t.procedure.output(v.partial(v.object({ data: PersonSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRandomUsers: t.procedure.output(v.partial(v.object({ data: UserProfileSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
