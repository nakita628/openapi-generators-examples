import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BatchPatchIdentitiesResponseSchema,
  CourierMessageStatusSchema,
  CreateIdentityBodySchema,
  CreateRecoveryCodeForIdentityBodySchema,
  CreateTestLoginFlowBodySchema,
  IdentitySchema,
  IdentityWithCredentialsSchema,
  JsonPatchDocumentSchema,
  LoginFlowSchema,
  ManageSessionsBodySchema,
  ManageSessionsResponseSchema,
  MessageSchema,
  PatchIdentitiesBodySchema,
  RecoveryCodeForIdentitySchema,
  RecoveryLinkForIdentitySchema,
  SessionSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminCourierMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Union([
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
              Schema.isLessThanOrEqualToBigInt(1000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(CourierMessageStatusSchema),
          recipient: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MessageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCourierMessagesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.Union([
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
              Schema.isLessThanOrEqualToBigInt(1000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250n))),
          page: Schema.optionalKey(
            Schema.Union([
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
          ),
          page_size: Schema.Union([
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
              Schema.isLessThanOrEqualToBigInt(500n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          consistency: Schema.optionalKey(Schema.Literals(['', 'strong', 'eventual'])),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          credentials_identifier: Schema.optionalKey(Schema.String),
          preview_credentials_identifier_similar: Schema.optionalKey(Schema.String),
          include_credential: Schema.optionalKey(Schema.Array(Schema.String)),
          organization_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IdentitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminIdentities: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIdentityBodySchema))
    .output(Schema.toStandardSchemaV1(IdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminIdentities: t.procedure
    .input(Schema.toStandardSchemaV1(PatchIdentitiesBodySchema))
    .output(Schema.toStandardSchemaV1(BatchPatchIdentitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentitiesByExternalExternalID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalID: Schema.String,
          include_credential: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'password',
                'oidc',
                'totp',
                'lookup_secret',
                'webauthn',
                'code',
                'passkey',
                'profile',
                'saml',
                'deviceauthn',
                'identifier_first',
                'link_recovery',
                'code_recovery',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          include_credential: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'password',
                'oidc',
                'totp',
                'lookup_secret',
                'webauthn',
                'code',
                'passkey',
                'profile',
                'saml',
                'deviceauthn',
                'identifier_first',
                'link_recovery',
                'code_recovery',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminIdentitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          credentials: Schema.optionalKey(IdentityWithCredentialsSchema),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
            }),
          ),
          metadata_admin: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
            }),
          ),
          metadata_public: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
            }),
          ),
          region: Schema.optionalKey(
            Schema.Literals([
              'eu-central',
              'asia-northeast',
              'us-east',
              'us-west',
              'eu',
              'asia',
              'us',
              'global',
            ]).annotate({
              description:
                'Region is the Ory Network region this identity is homed in. Optional;\nomit to leave the current region unchanged.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
            }),
          ),
          schema_id: Schema.String.annotate({
            description:
              "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits. If set\nwill update the Identity's SchemaID.",
          }),
          state: Schema.Literals(['active', 'inactive']).annotate({
            description:
              "State is the identity's state.\nactive StateActive\ninactive StateInactive",
          }),
          traits: Schema.Struct({}).annotate({
            description:
              "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIdentitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminIdentitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: JsonPatchDocumentSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIdentitiesIdCredentialsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.Literals([
            'password',
            'oidc',
            'totp',
            'lookup_secret',
            'webauthn',
            'code',
            'passkey',
            'profile',
            'saml',
            'deviceauthn',
            'identifier_first',
            'link_recovery',
            'code_recovery',
          ]),
          identifier: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentitiesIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.Union([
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
              Schema.isLessThanOrEqualToBigInt(1000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250n))),
          page: Schema.optionalKey(
            Schema.Union([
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
          ),
          page_size: Schema.Union([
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
              Schema.isLessThanOrEqualToBigInt(500n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          id: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SessionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIdentitiesIdSessions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRecoveryCode: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRecoveryCodeForIdentityBodySchema))
    .output(Schema.toStandardSchemaV1(RecoveryCodeForIdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRecoveryLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          return_to: Schema.optionalKey(Schema.String),
          expires_in: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/),
            ).annotate({
              description:
                'Link Expires In\n\nThe recovery link will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
            }),
          ),
          identity_id: Schema.String.check(Schema.isUUID()).annotate({
            description: "Identity to Recover\n\nThe identity's ID you wish to recover.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecoveryLinkForIdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Union([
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
              Schema.isLessThanOrEqualToBigInt(1000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          expand: Schema.optionalKey(Schema.Array(Schema.Literals(['identity', 'devices']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SessionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminSessions: t.procedure
    .input(Schema.toStandardSchemaV1(ManageSessionsBodySchema))
    .output(Schema.toStandardSchemaV1(ManageSessionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSessionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.Array(Schema.Literals(['identity', 'devices']))),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminSessionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminSessionsIdExtend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTestLoginFlows: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTestLoginFlowBodySchema))
    .output(Schema.toStandardSchemaV1(LoginFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
