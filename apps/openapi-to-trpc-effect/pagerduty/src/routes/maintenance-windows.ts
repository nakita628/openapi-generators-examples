import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { MaintenanceWindowSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const maintenanceWindowsRouter = t.router({
  getMaintenanceWindows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'team_ids[]': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          'service_ids[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'include[]': Schema.optionalKey(Schema.Literals(['teams', 'services', 'users'])),
          filter: Schema.optionalKey(Schema.Literals(['past', 'future', 'ongoing', 'open', 'all'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ maintenance_windows: Schema.Array(MaintenanceWindowSchema) })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMaintenanceWindows: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ maintenance_window: MaintenanceWindowSchema })),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ maintenance_window: MaintenanceWindowSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMaintenanceWindowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'include[]': Schema.optionalKey(Schema.Literals(['teams', 'services', 'users'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ maintenance_window: MaintenanceWindowSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMaintenanceWindowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, maintenance_window: MaintenanceWindowSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ maintenance_window: MaintenanceWindowSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceWindowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
