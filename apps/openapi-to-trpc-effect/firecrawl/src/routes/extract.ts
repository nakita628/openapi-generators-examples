import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ExtractResponseSchema,
  ExtractStatusResponseSchema,
  ScrapeOptionsSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

const t = initTRPC.create()

export const extractRouter = t.router({
  postExtract: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          urls: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URLs to extract data from. URLs should be in glob format.',
            }),
          ),
          prompt: Schema.optionalKey(
            Schema.String.annotate({ description: 'Prompt to guide the extraction process' }),
          ),
          schema: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
            }),
          ),
          enableWebSearch: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'When true, the extraction will use web search to find additional data',
          }),
          ignoreSitemap: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'When true, sitemap.xml files will be ignored during website scanning',
          }),
          includeSubdomains: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'When true, subdomains of the provided URLs will also be scanned',
          }),
          showSources: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When true, the sources used to extract the data will be included in the response as `sources` key',
          }),
          scrapeOptions: Schema.optionalKey(ScrapeOptionsSchema),
          ignoreInvalidURLs: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
          }),
          threatProtection: Schema.optionalKey(ThreatProtectionOverrideSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtractResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtractId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ExtractStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
