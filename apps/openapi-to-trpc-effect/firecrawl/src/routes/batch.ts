import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BatchScrapeResponseObjSchema,
  BatchScrapeStatusResponseObjSchema,
  CrawlErrorsResponseObjSchema,
  ScrapeOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatchScrape: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            urls: Schema.Array(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'The URL to scrape',
              }),
            ),
            webhook: Schema.optionalKey(
              Schema.Struct({
                url: Schema.String.annotate({
                  description:
                    'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
                }),
                headers: Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.String).annotate({
                    description: 'Headers to send to the webhook URL.',
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'Custom metadata that will be included in all webhook payloads for this crawl',
                  }),
                ),
                events: Schema.optionalKey(
                  Schema.Array(
                    Schema.Literals(['completed', 'page', 'failed', 'started']),
                  ).annotate({
                    description:
                      'Type of events that should be sent to the webhook URL. (default: all)',
                  }),
                ),
              }).annotate({ description: 'A webhook specification object.' }),
            ),
            maxConcurrency: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
              }),
            ),
            ignoreInvalidURLs: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description:
                'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
            }),
          })
          const M1 = ScrapeOptionsSchema
          const M2 = Schema.Struct({
            zeroDataRetention: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
            }),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchScrapeResponseObjSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchScrapeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(BatchScrapeStatusResponseObjSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchScrapeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literal('cancelled').annotate({ jsonSchemaExamples: ['cancelled'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchScrapeIdErrors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(CrawlErrorsResponseObjSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
