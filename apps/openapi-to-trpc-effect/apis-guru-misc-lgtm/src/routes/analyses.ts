import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AnalysisSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const analysesRouter = t.router({
  getAnalysesAnalysisId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'analysis-id': Schema.String.check(
            Schema.isPattern(/[a-f0-9]+/),
            Schema.makeFilter((input) => [...input].length === 40, {
              expected: 'a string of 40 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalysisSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesAnalysisIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'analysis-id': Schema.String,
          'sarif-version': Schema.optionalKey(Schema.String),
          'excluded-files': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaDeprecated: true })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-id': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          commit: Schema.String,
          language: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMaxLength(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesProjectIdCommitsCommitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'project-id': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          'commit-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalysisSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
