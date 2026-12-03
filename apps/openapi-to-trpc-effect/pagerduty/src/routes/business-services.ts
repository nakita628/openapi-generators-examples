import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BusinessServiceSchema,
  ImpactSchema,
  ImpactorSchema,
  LiveListResponseSchema,
  NotificationSubscriberSchema,
  NotificationSubscriptionWithContextSchema,
  PaginationSchema,
} from '../components'

const t = initTRPC.create()

export const businessServicesRouter = t.router({
  getBusinessServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ business_services: Schema.Array(BusinessServiceSchema) })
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
  postBusinessServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_service: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the Business Service.' }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'The description of the Business Service.' }),
              ),
              point_of_contact: Schema.optionalKey(
                Schema.String.annotate({ description: 'The owner of the Business Service.' }),
              ),
              team: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Team ID' })),
                }).annotate({
                  description: 'Reference to the team that owns the Business Service.',
                }),
              ),
            }).annotate({ description: 'The Business Service to be created' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ business_service: BusinessServiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ business_service: BusinessServiceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusinessServicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          business_service: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the Business Service.' }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'The description of the Business Service.' }),
              ),
              point_of_contact: Schema.optionalKey(
                Schema.String.annotate({ description: 'The owner of the Business Service.' }),
              ),
              team: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'The team ID' })),
                }).annotate({
                  description: 'Reference to the team that owns the Business Service.',
                }),
              ),
            }).annotate({ description: 'The Business Service to be created' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ business_service: BusinessServiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessServicesIdAccountSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ account_is_subscribed: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesIdAccountSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesIdSubscribers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({
            subscribers: Schema.optionalKey(Schema.Array(NotificationSubscriberSchema)),
          })
          const M2 = Schema.Struct({
            account_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the account belonging to the subscriber entity',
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
  postBusinessServicesIdSubscribers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          subscribers: Schema.Array(NotificationSubscriberSchema).check(
            Schema.isMinLength(1),
            Schema.isUnique(),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptions: Schema.optionalKey(
            Schema.Array(NotificationSubscriptionWithContextSchema),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesIdSupportingServicesImpacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'additional_fields[]': Schema.optionalKey(
            Schema.Literals(['services.highest_impacting_priority', 'total_impacted_count']),
          ),
          'ids[]': Schema.optionalKey(Schema.String),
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
  postBusinessServicesIdUnsubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          subscribers: Schema.Array(NotificationSubscriberSchema).check(
            Schema.isMinLength(1),
            Schema.isUnique(),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted_count: Schema.Number,
          unauthorized_count: Schema.Number,
          non_existent_count: Schema.Number,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesImpactors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ids[]': Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = LiveListResponseSchema
          const M1 = Schema.Struct({ impactors: Schema.optionalKey(Schema.Array(ImpactorSchema)) })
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
  getBusinessServicesImpacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'additional_fields[]': Schema.optionalKey(
            Schema.Literals(['services.highest_impacting_priority', 'total_impacted_count']),
          ),
          'ids[]': Schema.optionalKey(Schema.String),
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
  getBusinessServicesPriorityThresholds: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusinessServicesPriorityThresholds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global_threshold: Schema.Struct({
            id: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            order: Schema.Number,
          }),
        }).annotate({ description: '' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global_threshold: Schema.Struct({ id: Schema.String, order: Schema.Number }),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesPriorityThresholds: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
