import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AnimeSchema,
  CharacterSchema,
  MangaSchema,
  PersonSchema,
  UserProfileSchema,
} from '../components'

const t = initTRPC.create()

export const randomRouter = t.router({
  getRandomAnime: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(AnimeSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRandomManga: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(MangaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRandomCharacters: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CharacterSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRandomPeople: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PersonSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRandomUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserProfileSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
