import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { JsonObjectSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          filters: Schema.optionalKey(JsonObjectSchema),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          pageCursor: Schema.optionalKey(Schema.String),
          pageLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          unknown: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.String.annotate({ description: 'The "type" of the given document.' }),
                document: Schema.Struct({
                  title: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The primary name of the document (e.g. name, title, identifier, etc).',
                    }),
                  ),
                  text: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Free-form text of the document (e.g. description, content, etc).',
                    }),
                  ),
                  location: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The relative or absolute URL of the document (target when a search result is clicked).',
                    }),
                  ),
                }).annotate({ description: 'The raw value of the document, as indexed.' }),
                highlight: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Optional result highlight. Useful for improving the search result\ndisplay/experience.',
                  }),
                ),
                rank: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Optional result rank, where 1 is the first/top result returned. \nUseful for understanding search effectiveness in analytics.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['type', 'document', 'highlight', 'rank'].includes(key),
                ),
              ),
            ),
          ),
          nextPageCursor: Schema.optionalKey(Schema.String),
          previousPageCursor: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
