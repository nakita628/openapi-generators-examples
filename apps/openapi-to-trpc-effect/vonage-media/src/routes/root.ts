import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MediaSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.Literals(['ascending', 'descending'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('descending')))
            .annotate({ jsonSchemaExamples: ['ascending'] }),
          page_index: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ jsonSchemaExamples: [50] }),
          start_time: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1 week ago')),
          ).annotate({ jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'] }),
          end_time: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({ media: Schema.optionalKey(Schema.Array(MediaSchema)) }).annotate({
              description:
                'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
            }),
          ),
          _links: Schema.Struct({
            first: Schema.Struct({
              href: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
                jsonSchemaExamples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
              }),
            }),
            last: Schema.Struct({
              href: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
                jsonSchemaExamples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
              }),
            }),
            self: Schema.Struct({
              href: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
                jsonSchemaExamples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
              }),
            }),
          }),
          count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'The total number of records returned by your request.',
              jsonSchemaExamples: [1],
            }),
          page_index: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'The `page_index` used in your request.',
              jsonSchemaExamples: [0],
            }),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'The amount of records returned in this response.',
              jsonSchemaExamples: [20],
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
