import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const checkinRouter = t.router({
  postCheckin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_date: Schema.optionalKey(Schema.String),
          app_version: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          movie: Schema.optionalKey(
            Schema.Struct({
              ids: Schema.optionalKey(
                Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
              ),
              title: Schema.optionalKey(Schema.String),
              year: Schema.optionalKey(Schema.Number),
            }),
          ),
          sharing: Schema.optionalKey(
            Schema.Struct({
              tumblr: Schema.optionalKey(Schema.Boolean),
              twitter: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              message: 'Guardians of the Galaxy FTW!',
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              sharing: { tumblr: false, twitter: true },
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCheckin: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
