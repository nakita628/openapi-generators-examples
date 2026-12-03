import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DesignInputSchema,
  DesignOutputSchema,
  DesignOutputSummarySchema,
  MetadataSchema,
} from '../components'

const t = initTRPC.create()

export const designsRouter = t.router({
  getDesigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          summary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(MetadataSchema),
          result: Schema.optionalKey(Schema.Array(DesignOutputSummarySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesigns: t.procedure
    .input(Schema.toStandardSchemaV1(DesignInputSchema))
    .output(Schema.toStandardSchemaV1(DesignOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsPreBuilts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          summary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(MetadataSchema),
          result: Schema.optionalKey(Schema.Array(DesignOutputSummarySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsPreBuiltsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DesignOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignsPreBuiltsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          editor: Schema.optionalKey(
            Schema.Literals(['code', 'design']).annotate({
              description: 'The editor used in the UI.',
            }),
          ),
          name: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Duplicate: <original design name>')),
          ).annotate({ description: 'The name of the new design.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DesignOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DesignOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          editor: Schema.optionalKey(
            Schema.Literals(['code', 'design']).annotate({
              description: 'The editor used in the UI.',
            }),
          ),
          name: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Duplicate: <original design name>')),
          ).annotate({ description: 'The name of the new design.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DesignOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDesignsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDesignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          categories: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            )
              .check(Schema.isMaxLength(10), Schema.isUnique())
              .annotate({ description: 'The list of categories applied to the design' }),
          ),
          generate_plain_content: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
          }),
          html_content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1048576, {
                expected: 'a string of at most 1048576 characters',
              }),
            ).annotate({ description: 'The HTML content of the Design.' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('My Design')))
            .annotate({ description: 'Name of the Design.' }),
          plain_content: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1048576, {
              expected: 'a string of at most 1048576 characters',
            }),
          )
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed('<generated from html_content if left empty>'),
              ),
            )
            .annotate({ description: 'Plain text content of the Design.' }),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 5000, {
                expected: 'a string of at most 5000 characters',
              }),
            ).annotate({ description: 'Subject of the Design.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DesignOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
