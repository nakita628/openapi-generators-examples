import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { ListImportsOutputSchema, TableArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListImportsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListImports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageSize: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          TableArn: Schema.optionalKey(
            (() => {
              const M0 = TableArnSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImportsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
