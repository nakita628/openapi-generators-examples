import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CursorPaginationSchema,
  ImpactSchema,
  LiveListResponseSchema,
  StatusDashboardSchema,
} from '../components'

const t = initTRPC.create()

export const statusDashboardsRouter = t.router({
  getStatusDashboards: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CursorPaginationSchema
          const M1 = Schema.Struct({
            status_dashboards: Schema.optionalKey(Schema.Array(StatusDashboardSchema)),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status_dashboard: Schema.optionalKey(StatusDashboardSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsIdServiceImpacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'additional_fields[]': Schema.optionalKey(
            Schema.Literals(['services.highest_impacting_priority', 'total_impacted_count']),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = LiveListResponseSchema
          const M1 = Schema.Struct({ services: Schema.optionalKey(Schema.Array(ImpactSchema)) })
          const M2 = Schema.Struct({
            additional_fields: Schema.optionalKey(
              Schema.Struct({
                total_impacted_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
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
  getStatusDashboardsUrlSlugsUrlSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status_dashboard: Schema.optionalKey(StatusDashboardSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsUrlSlugsUrlSlugServiceImpacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url_slug: Schema.String,
          'additional_fields[]': Schema.optionalKey(
            Schema.Literals(['services.highest_impacting_priority', 'total_impacted_count']),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = LiveListResponseSchema
          const M1 = Schema.Struct({ services: Schema.optionalKey(Schema.Array(ImpactSchema)) })
          const M2 = Schema.Struct({
            additional_fields: Schema.optionalKey(
              Schema.Struct({
                total_impacted_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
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
})
