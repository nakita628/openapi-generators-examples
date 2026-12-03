import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { BlockDeviceMappingSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterImageRouter = t.router({
  getActionRegisterImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ImageLocation: Schema.optionalKey(Schema.String),
          Architecture: Schema.optionalKey(
            Schema.Literals(['i386', 'x86_64', 'arm64', 'x86_64_mac', 'arm64_mac']),
          ),
          BlockDeviceMapping: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = BlockDeviceMappingSchema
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
          ),
          Description: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          EnaSupport: Schema.optionalKey(Schema.Boolean),
          KernelId: Schema.optionalKey(Schema.String),
          Name: Schema.String,
          BillingProduct: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = StringSchema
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
          ),
          RamdiskId: Schema.optionalKey(Schema.String),
          RootDeviceName: Schema.optionalKey(Schema.String),
          SriovNetSupport: Schema.optionalKey(Schema.String),
          VirtualizationType: Schema.optionalKey(Schema.String),
          BootMode: Schema.optionalKey(Schema.Literals(['legacy-bios', 'uefi', 'uefi-preferred'])),
          TpmSupport: Schema.optionalKey(Schema.Literal('v2.0')),
          UefiData: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64000, {
                expected: 'a string of at most 64000 characters',
              }),
            ),
          ),
          ImdsSupport: Schema.optionalKey(Schema.Literal('v2.0')),
          Action: Schema.Literal('RegisterImage'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RegisterImage'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
