import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const scrobbleRouter = t.router({
  postScrobblePause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_date: Schema.optionalKey(Schema.String),
          app_version: Schema.optionalKey(Schema.String),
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
          progress: Schema.optionalKey(Schema.Number),
        }).annotate({
          jsonSchemaExamples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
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
              progress: 75,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrobbleStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_date: Schema.optionalKey(Schema.String),
          app_version: Schema.optionalKey(Schema.String),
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
          progress: Schema.optionalKey(Schema.Number),
        }).annotate({
          jsonSchemaExamples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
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
              progress: 1.25,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrobbleStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_date: Schema.optionalKey(Schema.String),
          app_version: Schema.optionalKey(Schema.String),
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
          progress: Schema.optionalKey(Schema.Number),
        }).annotate({
          jsonSchemaExamples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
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
              progress: 99.9,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
