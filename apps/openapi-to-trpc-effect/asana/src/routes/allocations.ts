import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AllocationRequestSchema,
  AllocationResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
} from '../components'

const t = initTRPC.create()

export const allocationsRouter = t.router({
  getAllocationsAllocationGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allocation_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AllocationResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAllocationsAllocationGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allocation_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          ),
          data: Schema.optionalKey(AllocationRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AllocationResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAllocationsAllocationGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allocation_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAllocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          parent: Schema.optionalKey(Schema.String),
          assignee: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'offset',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'path',
                'resource_subtype',
                'start_date',
                'uri',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(AllocationResponseSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          ),
          data: Schema.optionalKey(
            (() => {
              const M0 = AllocationRequestSchema
              const M1 = Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  ['assignee', 'end_date', 'parent', 'start_date'].every((key) => key in input),
                ),
              )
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AllocationResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
