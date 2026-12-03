import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  DryRunResultSchema,
  JsonObjectSchema,
  ListActionsResponseSchema,
  ListTasksResponseSchema,
  ListTemplatingExtensionsResponseSchema,
  ScaffolderScaffoldOptionsSchema,
  SerializedTaskEventSchema,
  SerializedTaskSchema,
  TaskStatusSchema,
  TemplateParameterSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2TemplatesNamespaceKindNameParameterSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, kind: Schema.String, name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateParameterSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Actions: t.procedure
    .output(Schema.toStandardSchemaV1(ListActionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Tasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdBy: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTasksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Tasks: t.procedure
    .input(Schema.toStandardSchemaV1(ScaffolderScaffoldOptionsSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TasksTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SerializedTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TasksTaskIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(TaskStatusSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TasksTaskIdRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.String,
          secrets: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TasksTaskIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          taskId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SerializedTaskEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DryRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template: Schema.Struct({}),
          values: JsonObjectSchema,
          secrets: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          directoryContents: Schema.Array(
            Schema.Struct({
              path: Schema.optionalKey(Schema.String),
              base64Content: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = DryRunResultSchema
          const M1 = Schema.Struct({
            steps: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({ id: Schema.String, name: Schema.String, action: Schema.String }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      ['id', 'name', 'action'].includes(key) ||
                      Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                  ),
                ),
              ),
            ),
            directoryContents: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  path: Schema.String,
                  executable: Schema.optionalKey(Schema.Boolean),
                  base64Content: Schema.String,
                }),
              ),
            ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AutocompleteProviderResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String,
          resource: Schema.String,
          context: Schema.Record(Schema.String, Schema.String),
          token: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({ title: Schema.optionalKey(Schema.String), id: Schema.String }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TemplatingExtensions: t.procedure
    .output(Schema.toStandardSchemaV1(ListTemplatingExtensionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
