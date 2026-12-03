import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CreateSearchResponseSchema, EngineSchema, ListEnginesResponseSchema } from '../components'

const t = initTRPC.create()

export const enginesRouter = t.router({
  getEngines: t.procedure.output(Schema.toStandardSchemaV1(ListEnginesResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnginesEngineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ engine_id: Schema.String.annotate({ jsonSchemaExamples: ['davinci'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EngineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnginesEngineIdSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          engine_id: Schema.String.annotate({ jsonSchemaExamples: ['davinci'] }),
          documents: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
            ).annotate({
              description:
                'Up to 200 documents to search over, provided as a list of strings.\n\nThe maximum document length (in tokens) is 2034 minus the number of tokens in the query.\n\nYou should specify either `documents` or a `file`, but not both.\n',
              jsonSchemaExamples: ["['White House', 'hospital', 'school']"],
            }),
          ),
          file: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of an uploaded file that contains documents to search over.\n\nYou should specify either `documents` or a `file`, but not both.\n',
            }),
          ),
          max_rerank: Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(200)))
            .annotate({
              description:
                'The maximum number of documents to be re-ranked and returned by search.\n\nThis flag only takes effect when `file` is set.\n',
            }),
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'Query to search against the documents.',
            jsonSchemaExamples: ['the president'],
          }),
          return_metadata: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'A special boolean flag for showing metadata. If set to `true`, each document entry in the returned JSON will contain a "metadata" field.\n\nThis flag only takes effect when `file` is set.\n',
            }),
          user: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
              jsonSchemaExamples: ['user-1234'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
