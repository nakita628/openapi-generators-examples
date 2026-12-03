import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  DataRepositoryAssociationIdsSchema,
  DescribeDataRepositoryAssociationsResponseSchema,
  FiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociationsRouter =
  t.router({
    postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociations: t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            MaxResults: Schema.optionalKey(Schema.String),
            NextToken: Schema.optionalKey(Schema.String),
            AssociationIds: Schema.optionalKey(
              (() => {
                const M0 = DataRepositoryAssociationIdsSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'IDs of the data repository associations whose descriptions you want to retrieve (String).',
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
            Filters: Schema.optionalKey(FiltersSchema),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(DescribeDataRepositoryAssociationsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
