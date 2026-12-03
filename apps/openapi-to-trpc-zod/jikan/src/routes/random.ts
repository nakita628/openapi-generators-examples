import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AnimeSchema,
  CharacterSchema,
  MangaSchema,
  PersonSchema,
  UserProfileSchema,
} from '../components'

const t = initTRPC.create()

export const randomRouter = t.router({
  getRandomAnime: t.procedure.output(z.object({ data: AnimeSchema.exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRandomManga: t.procedure.output(z.object({ data: MangaSchema.exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRandomCharacters: t.procedure
    .output(z.object({ data: CharacterSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRandomPeople: t.procedure
    .output(z.object({ data: PersonSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRandomUsers: t.procedure
    .output(z.object({ data: UserProfileSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
