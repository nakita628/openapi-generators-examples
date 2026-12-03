import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        page_size: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          250n,
        ),
        page_token: v.optional(v.string()),
        status: v.optional(CourierMessageStatusSchema),
        recipient: v.optional(v.string()),
      }),
    )
    .output(v.array(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCourierMessagesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentities: t.procedure
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          250n,
        ),
        page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          250n,
        ),
        page_token: v.optional(v.string()),
        consistency: v.optional(v.picklist(['', 'strong', 'eventual'])),
        ids: v.optional(v.array(v.string())),
        credentials_identifier: v.optional(v.string()),
        preview_credentials_identifier_similar: v.optional(v.string()),
        include_credential: v.optional(v.array(v.string())),
        organization_id: v.optional(v.string()),
      }),
    )
    .output(v.array(IdentitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminIdentities: t.procedure
    .input(CreateIdentityBodySchema)
    .output(IdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminIdentities: t.procedure
    .input(PatchIdentitiesBodySchema)
    .output(BatchPatchIdentitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentitiesByExternalExternalID: t.procedure
    .input(
      v.object({
        externalID: v.string(),
        include_credential: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(IdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentitiesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        include_credential: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(IdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminIdentitiesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        credentials: v.optional(IdentityWithCredentialsSchema),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
            ),
          ),
        ),
        metadata_admin: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
            ),
          ),
        ),
        metadata_public: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
            ),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.picklist([
              'eu-central',
              'asia-northeast',
              'us-east',
              'us-west',
              'eu',
              'asia',
              'us',
              'global',
            ]),
            v.description(
              'Region is the Ory Network region this identity is homed in. Optional;\nomit to leave the current region unchanged.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
            ),
          ),
        ),
        schema_id: v.pipe(
          v.string(),
          v.description(
            "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits. If set\nwill update the Identity's SchemaID.",
          ),
        ),
        state: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description(
            "State is the identity's state.\nactive StateActive\ninactive StateInactive",
          ),
        ),
        traits: v.pipe(
          v.object({}),
          v.description(
            "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
          ),
        ),
      }),
    )
    .output(IdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIdentitiesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminIdentitiesId: t.procedure
    .input(v.object({ id: v.string(), body: JsonPatchDocumentSchema }))
    .output(IdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIdentitiesIdCredentialsType: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.picklist([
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
        identifier: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentitiesIdSessions: t.procedure
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          250n,
        ),
        page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          250n,
        ),
        page_token: v.optional(v.string()),
        id: v.string(),
        active: v.optional(v.boolean()),
      }),
    )
    .output(v.array(SessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIdentitiesIdSessions: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminRecoveryCode: t.procedure
    .input(CreateRecoveryCodeForIdentityBodySchema)
    .output(RecoveryCodeForIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRecoveryLink: t.procedure
    .input(
      v.object({
        return_to: v.optional(v.string()),
        expires_in: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)),
            v.description(
              'Link Expires In\n\nThe recovery link will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
            ),
          ),
        ),
        identity_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("Identity to Recover\n\nThe identity's ID you wish to recover."),
        ),
      }),
    )
    .output(RecoveryLinkForIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSessions: t.procedure
    .input(
      v.object({
        page_size: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          250n,
        ),
        page_token: v.optional(v.string()),
        active: v.optional(v.boolean()),
        expand: v.optional(v.array(v.picklist(['identity', 'devices']))),
      }),
    )
    .output(v.array(SessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminSessions: t.procedure
    .input(ManageSessionsBodySchema)
    .output(ManageSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSessionsId: t.procedure
    .input(
      v.object({
        expand: v.optional(v.array(v.picklist(['identity', 'devices']))),
        id: v.string(),
      }),
    )
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminSessionsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminSessionsIdExtend: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTestLoginFlows: t.procedure
    .input(CreateTestLoginFlowBodySchema)
    .output(LoginFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
