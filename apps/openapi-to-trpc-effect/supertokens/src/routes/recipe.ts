import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  StatusOKSchema,
  TenantConfigSchema,
  TenantConfigV2Schema,
  TenantInputSchema,
  TenantInputV2Schema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const recipeRouter = t.router({
  postRecipeTotpDeviceImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          ),
          skew: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
          period: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
          secretKey: Schema.String.annotate({
            jsonSchemaExamples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            deviceName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['d1'] })),
          }),
          Schema.Struct({
            status: Schema.optionalKey(Schema.Literal('DEVICE_ALREADY_EXISTS_ERROR')),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyConnectionuridomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            connectionUriDomain: Schema.String.annotate({
              jsonSchemaExamples: ['core-1234.supertokens.io:3567'],
            }),
          })
          const M1 = TenantInputSchema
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyConnectionuridomainV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            connectionUriDomain: Schema.String.annotate({
              jsonSchemaExamples: ['core-1234.supertokens.io:3567'],
            }),
          })
          const M1 = TenantInputV2Schema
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeMultitenancyConnectionuridomainRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionUriDomain: Schema.String.annotate({
            jsonSchemaExamples: ['core-1234.supertokens.io:3567'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, didExist: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyConnectionuridomainList: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: StatusOKSchema,
          connectionUriDomains: Schema.Array(
            Schema.Struct({
              connectionUriDomain: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['core-1234.supertokens.io:3567'] }),
              ),
              apps: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    appId: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['app1'] }),
                    ),
                    tenants: Schema.optionalKey(Schema.Array(TenantConfigSchema)),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyConnectionuridomainListV2: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: StatusOKSchema,
          connectionUriDomains: Schema.Array(
            Schema.Struct({
              connectionUriDomain: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['core-1234.supertokens.io:3567'] }),
              ),
              apps: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    appId: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['app1'] }),
                    ),
                    tenants: Schema.optionalKey(Schema.Array(TenantConfigV2Schema)),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            appId: Schema.String.annotate({ jsonSchemaExamples: ['app1'] }),
          })
          const M1 = TenantInputSchema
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipeMultitenancyAppV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            appId: Schema.String.annotate({ jsonSchemaExamples: ['app1'] }),
          })
          const M1 = TenantInputV2Schema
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipeMultitenancyAppRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String.annotate({ jsonSchemaExamples: ['app1'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: StatusOKSchema, didExist: Schema.Boolean }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyAppList: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: StatusOKSchema,
          apps: Schema.Array(
            Schema.Struct({
              appId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app1'] })),
              tenants: Schema.optionalKey(Schema.Array(TenantConfigSchema)),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipeMultitenancyAppListV2: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: StatusOKSchema,
          apps: Schema.Array(
            Schema.Struct({
              appId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app1'] })),
              tenants: Schema.optionalKey(Schema.Array(TenantConfigV2Schema)),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
