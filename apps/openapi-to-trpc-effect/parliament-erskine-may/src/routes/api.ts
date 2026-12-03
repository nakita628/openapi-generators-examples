import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ErskineMayChapterOverviewSchema,
  ErskineMayIndexTermSchema,
  ErskineMayIndexTermSearchResultErskineMaySearchSchema,
  ErskineMayParagraphSearchResultErskineMaySearchSchema,
  ErskineMayPartSchema,
  ErskineMaySectionDetailSchema,
  ErskineMaySectionOverviewSchema,
  ErskineMaySectionSearchResultErskineMaySearchSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiChapterChapterNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chapterNumber: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErskineMayChapterOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIndexTermBrowse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startLetter: Schema.optionalKey(Schema.String),
          skip: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          take: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIndexTermIndexTermId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexTermId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErskineMayIndexTermSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPart: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ErskineMayPartSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPartPartNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partNumber: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErskineMayPartSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchIndexTermSearchResultsSearchTerm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerm: Schema.String,
          skip: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          take: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErskineMayIndexTermSearchResultErskineMaySearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchParagraphReference: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reference: Schema.String })))
    .output(Schema.toStandardSchemaV1(ErskineMaySectionOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchParagraphSearchResultsSearchTerm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerm: Schema.String,
          skip: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          take: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErskineMayParagraphSearchResultErskineMaySearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSectionSearchResultsSearchTerm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerm: Schema.String,
          skip: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          take: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErskineMaySectionSearchResultErskineMaySearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectionSectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sectionId: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErskineMaySectionDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectionSectionIdStep: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sectionId: Schema.Number.check(Schema.isInt32()),
          step: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErskineMaySectionOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
