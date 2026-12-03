import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  FilterSchema,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociationsRouter = t.router(
  {
    getActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations: t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: Schema.optionalKey(
              Schema.Array(
                (() => {
                  const M0 = LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema
                  const M1 = Schema.Unknown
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
            ),
            Filter: Schema.optionalKey(
              Schema.Array(
                (() => {
                  const M0 = FilterSchema
                  const M1 = Schema.Unknown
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
            ),
            MaxResults: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(5),
                Schema.isLessThanOrEqualTo(1000),
              ),
            ),
            NextToken: Schema.optionalKey(Schema.String),
            DryRun: Schema.optionalKey(Schema.Boolean),
            Action: Schema.Literal(
              'DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
            ),
            Version: Schema.Literal('2016-11-15'),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
    postActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations: t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            MaxResults: Schema.optionalKey(Schema.String),
            NextToken: Schema.optionalKey(Schema.String),
            Action: Schema.Literal(
              'DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
            ),
            Version: Schema.Literal('2016-11-15'),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
