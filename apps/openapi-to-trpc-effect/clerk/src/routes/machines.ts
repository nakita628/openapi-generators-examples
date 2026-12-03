import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { MachineSchema, MachineScopeSchema } from '../components'

const t = initTRPC.create()

export const machinesRouter = t.router({
  getMachines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          query: Schema.optionalKey(Schema.String),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-created_at'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(MachineSchema),
          total_count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of machines',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the machine' }),
          scoped_machines: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(150))
              .annotate({
                description:
                  'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
              }),
          ),
          default_token_ttl: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(315360000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
            .annotate({
              description:
                'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = MachineSchema
          const M1 = Schema.Struct({
            secret_key: Schema.String.annotate({
              description: 'The secret key for the machine, only returned upon creation.',
              readOnly: true,
            }),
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
  getMachinesMachineId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MachineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMachinesMachineId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.Literal('machine').annotate({
            description: "String representing the object's type.",
          }),
          id: Schema.String.annotate({ description: 'The ID of the deleted machine' }),
          deleted: Schema.Literal(true).annotate({
            description: 'Whether the machine was successfully deleted',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMachinesMachineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          machine_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the machine' }),
          ),
          default_token_ttl: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(315360000),
            ).annotate({
              description:
                'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MachineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMachinesMachineIdSecretKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ machine_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.Literal('machine_secret_key').annotate({
            description: "String representing the object's type.",
          }),
          secret: Schema.String.annotate({
            description: 'The secret key for the machine.',
            readOnly: true,
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachinesMachineIdSecretKeyRotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          machine_id: Schema.String,
          previous_token_ttl: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(28800),
          ).annotate({
            description:
              'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.Literal('machine_secret_key').annotate({
            description: "String representing the object's type.",
          }),
          secret: Schema.String.annotate({
            description: 'The secret key for the machine.',
            readOnly: true,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachinesMachineIdScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          machine_id: Schema.String,
          to_machine_id: Schema.String.annotate({
            description: 'The ID of the machine that will be scoped to the current machine',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MachineScopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMachinesMachineIdScopesOtherMachineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ machine_id: Schema.String, other_machine_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.Literal('machine_scope').annotate({
            description: "String representing the object's type.",
          }),
          from_machine_id: Schema.String.annotate({
            description: 'The ID of the machine that had access to the target machine',
          }),
          to_machine_id: Schema.String.annotate({
            description: 'The ID of the machine that was being accessed',
          }),
          deleted: Schema.Literal(true).annotate({
            description: 'Whether the machine scope was successfully deleted',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
