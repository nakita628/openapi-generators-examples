import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { LoginFlowV2CredentialsSchema, LoginFlowV2Schema } from '../components'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAvatarUserIdSizeDark: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
          guestFallback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAvatarUserIdSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
          guestFallback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          v: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCsrftoken: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpLoginV2Poll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.annotate({ description: 'Token of the flow' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoginFlowV2CredentialsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpLoginV2: t.procedure
    .output(Schema.toStandardSchemaV1(LoginFlowV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAvatarGuestGuestNameSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestName: Schema.String,
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
          darkTheme: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAvatarGuestGuestNameSizeDark: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestName: Schema.String,
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpLoginConfirm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.String.annotate({ description: 'The password of the user' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lastLogin: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpOcmProvider: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean,
          apiVersion: Schema.String,
          endPoint: Schema.String,
          resourceTypes: Schema.Array(
            Schema.Struct({
              name: Schema.String,
              shareTypes: Schema.Array(Schema.String),
              protocols: Schema.Struct({ webdav: Schema.String }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCorePreviewPng: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          x: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(-1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(32n))),
          y: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(-1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(32n))),
          a: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          forceIcon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          mode: Schema.Literals(['fill', 'cover']).pipe(
            Schema.withDecodingDefault(Effect.succeed('fill')),
          ),
          mimeFallback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCorePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          x: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(-1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(32n))),
          y: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(-1n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(32n))),
          a: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          forceIcon: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          mode: Schema.Literals(['fill', 'cover']).pipe(
            Schema.withDecodingDefault(Effect.succeed('fill')),
          ),
          mimeFallback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCoreMimeicon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mime: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('application/octet-stream')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCoreReferencesPreviewReferenceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ referenceId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpCoreWipeCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.annotate({ description: 'App password' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ wipe: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpCoreWipeSuccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.annotate({ description: 'App password' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
