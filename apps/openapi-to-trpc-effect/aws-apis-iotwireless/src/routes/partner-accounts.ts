import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AmazonIdSchema,
  AppServerPrivateKeySchema,
  AssociateAwsAccountWithPartnerAccountResponseSchema,
  DisassociateAwsAccountFromPartnerAccountResponseSchema,
  GetPartnerAccountResponseSchema,
  ListPartnerAccountsResponseSchema,
  TagSchema,
  UpdatePartnerAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const partnerAccountsRouter = t.router({
  getPartnerAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(250),
            ).annotate({
              description: 'The maximum number of results to return in this operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPartnerAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Sidewalk: Schema.Struct({
            AmazonId: Schema.optionalKey(
              (() => {
                const M0 = AmazonIdSchema
                const M1 = Schema.Unknown.annotate({ description: 'The Sidewalk Amazon ID.' })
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
            AppServerPrivateKey: Schema.optionalKey(
              (() => {
                const M0 = AppServerPrivateKeySchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The Sidewalk application server private key.',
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
          }).annotate({ description: 'Information about a Sidewalk account.' }),
          ClientRequestToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({
                description:
                  'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateAwsAccountWithPartnerAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartnerAccountsPartnerAccountIdPartnerType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PartnerAccountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          partnerType: Schema.Literal('Sidewalk'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPartnerAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePartnerAccountsPartnerAccountIdPartnerType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PartnerAccountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          partnerType: Schema.Literal('Sidewalk'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateAwsAccountFromPartnerAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPartnerAccountsPartnerAccountIdPartnerType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PartnerAccountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          partnerType: Schema.Literal('Sidewalk'),
          Sidewalk: Schema.Struct({
            AppServerPrivateKey: Schema.optionalKey(
              (() => {
                const M0 = AppServerPrivateKeySchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The new Sidewalk application server private key.',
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
          }).annotate({ description: 'Sidewalk update.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePartnerAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
