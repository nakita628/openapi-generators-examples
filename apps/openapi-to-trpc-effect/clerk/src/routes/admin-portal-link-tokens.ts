import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const adminPortalLinkTokensRouter = t.router({
  postAdminPortalLinkTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            organization_id: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^org_\w{27}$/)),
            ),
            it_contact_id: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
            scopes: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              ),
            ),
            seconds_until_expiration: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThan(0),
              Schema.isLessThanOrEqualTo(86400),
            ).pipe(Schema.withDecodingDefault(Effect.succeed(3600))),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['organization_id', 'it_contact_id', 'scopes', 'seconds_until_expiration'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.Literal('admin_portal_link_token'),
            id: Schema.String.check(Schema.isPattern(/^aplt_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'],
            }),
            admin_portal_link_id: Schema.String.check(Schema.isPattern(/^apl_\w{27}$/)).annotate({
              description: 'The origin-level admin_portal_link this token was issued for.',
              jsonSchemaExamples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
            }),
            instance_id: Schema.String.check(Schema.isPattern(/^ins_\w{27}$/)).annotate({
              jsonSchemaExamples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            organization_id: Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^org_\w{27}$/)),
            ).annotate({
              description: 'Optional. Present only when the link is scoped to an existing org.',
              jsonSchemaExamples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            it_contact_id: Schema.NullOr(Schema.String).annotate({
              description: 'Optional opaque reference to the IT contact associated with this link.',
              jsonSchemaExamples: ['usr_abc123'],
            }),
            scopes: Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Caller-provided scopes for this token.',
              jsonSchemaExamples: [['admin_portal:read']],
            }),
            token: Schema.String.annotate({
              description:
                'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
              jsonSchemaExamples: ['aplt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
            }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the token will expire, in milliseconds.',
              jsonSchemaExamples: [1716883200000],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the token was created, in milliseconds.',
              jsonSchemaExamples: [1716883200000],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the token was last updated, in milliseconds.',
              jsonSchemaExamples: [1716883200000],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'admin_portal_link_id',
                'instance_id',
                'organization_id',
                'it_contact_id',
                'scopes',
                'token',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'created_at',
                'updated_at',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminPortalLinkTokensAdminPortalLinkTokenIDRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adminPortalLinkTokenID: Schema.String.check(Schema.isPattern(/^aplt_[0-9A-Fa-f]{32}$/)),
          revocation_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            object: Schema.Literal('admin_portal_link_token'),
            id: Schema.String.check(Schema.isPattern(/^aplt_[0-9A-Fa-f]{32}$/)).annotate({
              jsonSchemaExamples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'],
            }),
            admin_portal_link_id: Schema.String.check(Schema.isPattern(/^apl_\w{27}$/)).annotate({
              description: 'The origin-level admin_portal_link this token was issued for.',
              jsonSchemaExamples: ['apl_3beecc9c60adb5f9b850e91a8d2'],
            }),
            instance_id: Schema.String.check(Schema.isPattern(/^ins_\w{27}$/)).annotate({
              jsonSchemaExamples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            organization_id: Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^org_\w{27}$/)),
            ).annotate({
              description: 'Optional. Present only when the link is scoped to an existing org.',
              jsonSchemaExamples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
            }),
            it_contact_id: Schema.NullOr(Schema.String).annotate({
              description: 'Optional opaque reference to the IT contact associated with this link.',
              jsonSchemaExamples: ['usr_abc123'],
            }),
            scopes: Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Caller-provided scopes for this token.',
              jsonSchemaExamples: [['admin_portal:read']],
            }),
            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            revocation_reason: Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Revoked by user'],
            }),
            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            expiration: Schema.NullOr(Schema.Number).annotate({
              description: 'The timestamp for when the token will expire, in milliseconds.',
              jsonSchemaExamples: [1716883200000],
            }),
            created_at: Schema.Number.annotate({
              description: 'The timestamp for when the token was created, in milliseconds.',
              jsonSchemaExamples: [1716883200000],
            }),
            updated_at: Schema.Number.annotate({
              description: 'The timestamp for when the token was last updated, in milliseconds.',
              jsonSchemaExamples: [1716883200000],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'object',
                'id',
                'admin_portal_link_id',
                'instance_id',
                'organization_id',
                'it_contact_id',
                'scopes',
                'revoked',
                'revocation_reason',
                'expired',
                'expiration',
                'created_at',
                'updated_at',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
