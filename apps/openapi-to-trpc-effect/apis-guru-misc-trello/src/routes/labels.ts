import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const labelsRouter = t.router({
  postLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          token: Schema.String,
          color: Schema.optionalKey(
            Schema.String.annotate({ description: 'A valid label color or null' }),
          ),
          idBoard: Schema.optionalKey(Schema.String.annotate({ description: 'An id' })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idLabel: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idLabel: Schema.String,
          key: Schema.String,
          token: Schema.String,
          color: Schema.optionalKey(
            Schema.String.annotate({ description: 'A valid label color or null' }),
          ),
          idBoard: Schema.optionalKey(Schema.String.annotate({ description: 'An id' })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsIdLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ idLabel: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabelBoard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idLabel: Schema.String,
          fields: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsIdLabelBoardField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idLabel: Schema.String,
          field: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabelColor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idLabel: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'A valid label color or null' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsIdLabelName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idLabel: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
