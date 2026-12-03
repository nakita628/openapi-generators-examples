import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenreQueryFilterSchema, GenresSchema } from '../components'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenresAnime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(GenreQueryFilterSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenresSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresManga: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(GenreQueryFilterSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenresSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
