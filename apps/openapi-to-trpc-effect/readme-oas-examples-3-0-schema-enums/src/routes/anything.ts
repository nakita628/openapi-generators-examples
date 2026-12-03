import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingStrings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enum: Schema.optionalKey(
            Schema.Literals([0, 1, 2]).annotate({ description: "A regular ol' enum" }),
          ),
          'enum *required': Schema.Literals([0, 1, 2]).annotate({
            description: "A regular ol' enum",
          }),
          'enum (with default)': Schema.Literals([0, 1, 2])
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'This enum has a `default` of `1`.' }),
          'enum (with default) *required': Schema.Literals([0, 1, 2])
            .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
            .annotate({
              description:
                'A required enum with a default (if a field is required it should probably always have a default, eh?)',
            }),
          'enum (with example)': Schema.optionalKey(
            Schema.Literals([0, 1, 2]).annotate({
              description: 'This enum has a `example` of `1`.',
              jsonSchemaExamples: [1],
            }),
          ),
          'enum (with example) *required': Schema.Literals([0, 1, 2]).annotate({
            description: 'This enum has a `example` of `1` and is required.',
            jsonSchemaExamples: [1],
          }),
          'enum (with empty option)': Schema.optionalKey(
            Schema.Literals(['', 0, 1, 2]).annotate({
              description: 'This enum has an empty string (`""`) as one of its available options.',
            }),
          ),
          'enum (with duplicate options)': Schema.optionalKey(
            Schema.Literals(['', '', 0, 2, 2]).annotate({
              description:
                'This enum has multiple duplicate options, they should get deduped in the UI',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnythingStrings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            enum: Schema.optionalKey(
              Schema.Literals([true, false]).annotate({ description: "A regular ol' enum" }),
            ),
            'enum *required': Schema.Literals([true, false]).annotate({
              description: "A regular ol' enum",
            }),
            'enum (with default)': Schema.Literals([true, false])
              .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
              .annotate({ description: 'This enum has a `default` of `false`.' }),
            'enum (with default) *required': Schema.Literals([true, false])
              .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
              .annotate({
                description:
                  'A required enum with a default (if a field is required it should probably always have a default, eh?)',
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            ['enum (with example) *required'].every((key) => key in input),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingStrings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enum: Schema.optionalKey(
            Schema.Literals(['available', 'pending', 'sold']).annotate({
              description: "A regular ol' enum",
            }),
          ),
          'enum *required': Schema.Literals(['available', 'pending', 'sold']).annotate({
            description: "A regular ol' enum",
          }),
          'enum (with default)': Schema.Literals(['available', 'pending', 'sold'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('available')))
            .annotate({ description: 'This enum has a `default` of `available`.' }),
          'enum (with default) *required': Schema.Literals(['available', 'pending', 'sold'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('available')))
            .annotate({
              description:
                'A required enum with a default (if a field is required it should probably always have a default, eh?)',
            }),
          'enum (with example)': Schema.optionalKey(
            Schema.Literals(['available', 'pending', 'sold']).annotate({
              description: 'This enum has a `example` of `pending`.',
              jsonSchemaExamples: ['pending'],
            }),
          ),
          'enum (with example) *required': Schema.Literals([
            'available',
            'pending',
            'sold',
          ]).annotate({
            description: 'This enum has a `example` of `pending` and is required.',
            jsonSchemaExamples: ['pending'],
          }),
          'enum (with non-value example)': Schema.optionalKey(
            Schema.Literals(['available', 'pending', 'sold']).annotate({
              description:
                "This enum has an example that isn't part of the enum, so the option does not get hidden",
              jsonSchemaExamples: ['Choose...'],
            }),
          ),
          'enum (with non-value example) *required': Schema.Literals([
            'available',
            'pending',
            'sold',
          ]).annotate({
            description:
              "This enum has an example that isn't part of the enum, so the option does not get hidden",
            jsonSchemaExamples: ['Choose...'],
          }),
          'enum (with empty option)': Schema.optionalKey(
            Schema.Literals(['', 'available', 'pending', 'sold']).annotate({
              description: 'This enum has an empty string (`""`) as one of its available options.',
            }),
          ),
          'enum (with duplicate options)': Schema.optionalKey(
            Schema.Literals(['', '', 'available', 'available']).annotate({
              description:
                'This enum has multiple duplicate options, they should get deduped in the UI',
            }),
          ),
          'enum (with empty option and empty default)': Schema.Literal('')
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({
              description:
                'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
