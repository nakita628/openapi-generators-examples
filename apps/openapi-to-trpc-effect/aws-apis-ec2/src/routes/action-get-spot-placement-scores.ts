import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ArchitectureTypeSetSchema,
  InstanceRequirementsRequestSchema,
  StringSchema,
  VirtualizationTypeSetSchema,
} from '../components'

const t = initTRPC.create()

export const ActionGetSpotPlacementScoresRouter = t.router({
  getActionGetSpotPlacementScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceType: Schema.optionalKey(
            Schema.Array(StringSchema).check(Schema.isMinLength(0), Schema.isMaxLength(1000)),
          ),
          TargetCapacity: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2000000000),
          ),
          TargetCapacityUnitType: Schema.optionalKey(
            Schema.Literals(['vcpu', 'memory-mib', 'units']),
          ),
          SingleAvailabilityZone: Schema.optionalKey(Schema.Boolean),
          RegionName: Schema.optionalKey(
            Schema.Array(StringSchema).check(Schema.isMinLength(0), Schema.isMaxLength(10)),
          ),
          InstanceRequirementsWithMetadata: Schema.optionalKey(
            Schema.Struct({
              ArchitectureTypes: Schema.optionalKey(
                (() => {
                  const M0 = ArchitectureTypeSetSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The architecture type.' })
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
              VirtualizationTypes: Schema.optionalKey(
                (() => {
                  const M0 = VirtualizationTypeSetSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The virtualization type.' })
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
              InstanceRequirements: Schema.optionalKey(
                (() => {
                  const M0 = InstanceRequirementsRequestSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.',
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
            }).annotate({
              description:
                "<p>The architecture type, virtualization type, and other attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <p>If you specify <code>InstanceRequirementsWithMetadataRequest</code>, you can't specify <code>InstanceTypes</code>.</p>",
            }),
          ),
          DryRun: Schema.optionalKey(Schema.Boolean),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('GetSpotPlacementScores'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSpotPlacementScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('GetSpotPlacementScores'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
