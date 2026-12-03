import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        status: CourierMessageStatusSchema.exactOptional(),
        recipient: z.string().exactOptional(),
      }),
    )
    .output(z.array(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCourierMessagesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentities: t.procedure
    .input(
      z.object({
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(500n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        consistency: z.enum(['', 'strong', 'eventual']).exactOptional(),
        ids: z.array(z.string()).exactOptional(),
        credentials_identifier: z.string().exactOptional(),
        preview_credentials_identifier_similar: z.string().exactOptional(),
        include_credential: z.array(z.string()).exactOptional(),
        organization_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(IdentitySchema))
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
      z.object({
        externalID: z.string(),
        include_credential: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(IdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentitiesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        include_credential: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(IdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminIdentitiesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        credentials: IdentityWithCredentialsSchema.exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
          })
          .exactOptional(),
        metadata_admin: z
          .any()
          .meta({
            description:
              'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
          })
          .exactOptional(),
        metadata_public: z
          .any()
          .meta({
            description:
              'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
          })
          .exactOptional(),
        region: z
          .enum([
            'eu-central',
            'asia-northeast',
            'us-east',
            'us-west',
            'eu',
            'asia',
            'us',
            'global',
          ])
          .meta({
            description:
              'Region is the Ory Network region this identity is homed in. Optional;\nomit to leave the current region unchanged.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
          })
          .exactOptional(),
        schema_id: z
          .string()
          .meta({
            description:
              "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits. If set\nwill update the Identity's SchemaID.",
          }),
        state: z
          .enum(['active', 'inactive'])
          .meta({
            description:
              "State is the identity's state.\nactive StateActive\ninactive StateInactive",
          }),
        traits: z
          .object({})
          .meta({
            description:
              "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
          }),
      }),
    )
    .output(IdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIdentitiesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminIdentitiesId: t.procedure
    .input(z.object({ id: z.string(), body: JsonPatchDocumentSchema }))
    .output(IdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIdentitiesIdCredentialsType: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.enum([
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
        identifier: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIdentitiesIdSessions: t.procedure
    .input(
      z.object({
        per_page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(500n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        id: z.string(),
        active: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(SessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIdentitiesIdSessions: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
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
      z.object({
        return_to: z.string().exactOptional(),
        expires_in: z
          .string()
          .regex(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)
          .meta({
            description:
              'Link Expires In\n\nThe recovery link will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
          })
          .exactOptional(),
        identity_id: z
          .uuid()
          .meta({ description: "Identity to Recover\n\nThe identity's ID you wish to recover." }),
      }),
    )
    .output(RecoveryLinkForIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSessions: t.procedure
    .input(
      z.object({
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        expand: z.array(z.enum(['identity', 'devices'])).exactOptional(),
      }),
    )
    .output(z.array(SessionSchema))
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
      z.object({
        expand: z.array(z.enum(['identity', 'devices'])).exactOptional(),
        id: z.string(),
      }),
    )
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminSessionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminSessionsIdExtend: t.procedure
    .input(z.object({ id: z.string() }))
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
