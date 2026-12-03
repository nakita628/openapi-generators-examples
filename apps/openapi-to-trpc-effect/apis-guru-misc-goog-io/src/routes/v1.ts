import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SerpDataSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CrawlQuery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          answer: Schema.optionalKey(Schema.String),
          results: Schema.optionalKey(Schema.Array(Schema.String)),
          total: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesQuery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          answers: Schema.optionalKey(Schema.Array(Schema.String)),
          image_results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                image: Schema.optionalKey(
                  Schema.Struct({
                    alt: Schema.optionalKey(Schema.String),
                    src: Schema.optionalKey(Schema.String),
                  }),
                ),
                link: Schema.optionalKey(
                  Schema.Struct({
                    domain: Schema.optionalKey(Schema.String),
                    href: Schema.optionalKey(Schema.String),
                    title: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ),
          ),
          results: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NewsQuery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entries: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                guidislink: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                link: Schema.optionalKey(Schema.String),
                links: Schema.optionalKey(Schema.String),
                published: Schema.optionalKey(Schema.String),
                published_parsed: Schema.optionalKey(Schema.String),
                source: Schema.optionalKey(Schema.String),
                sub_articles: Schema.optionalKey(Schema.String),
                summary: Schema.optionalKey(Schema.String),
                summary_detail: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                title_detail: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          feed: Schema.optionalKey(
            Schema.Struct({
              generator: Schema.optionalKey(Schema.String),
              generator_detail: Schema.optionalKey(Schema.String),
              language: Schema.optionalKey(Schema.String),
              link: Schema.optionalKey(Schema.String),
              links: Schema.optionalKey(Schema.String),
              publisher: Schema.optionalKey(Schema.String),
              publisher_detail: Schema.optionalKey(Schema.String),
              rights: Schema.optionalKey(Schema.String),
              rights_detail: Schema.optionalKey(Schema.String),
              subtitle: Schema.optionalKey(Schema.String),
              subtitle_detail: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
              updated: Schema.optionalKey(Schema.String),
              updated_parsed: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SearchQuery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          answer: Schema.optionalKey(Schema.String),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(Schema.String),
                link: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          total: Schema.optionalKey(Schema.String),
        }).annotate({ description: 'results' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Serp: t.procedure
    .input(Schema.toStandardSchemaV1(SerpDataSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          query: Schema.optionalKey(Schema.String),
          searched_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          website: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
