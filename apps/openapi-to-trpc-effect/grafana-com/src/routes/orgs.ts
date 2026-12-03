import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FormattedApiOrgPublicSchema,
  FormattedApiOrgSettingsSchema,
  FormattedOrgMembershipSchema,
  GetInstances200ResponseSchema,
  GetOrgBilledUsage200ResponseSchema,
  OrgBilledUsageHistorySchema,
  OrgMemberListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  getOrgsOrgSlugOrIdBilledUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgSlugOrId: Schema.String,
          month: Schema.Number.check(Schema.isInt()),
          year: Schema.Number.check(Schema.isInt()),
          format: Schema.optionalKey(Schema.Literal('csv')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOrgBilledUsage200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgSlugOrIdBilledUsageHistory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgSlugOrId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrgBilledUsageHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgSlugInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgSlug: Schema.String,
          cluster: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          idIn: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          name: Schema.optionalKey(Schema.String),
          nameIn: Schema.optionalKey(Schema.Array(Schema.String)),
          orderBy: Schema.optionalKey(
            Schema.Literals([
              'id',
              'name',
              'version',
              'createdAt',
              'runningVersion',
              'billingActiveUsers',
              'billingGrafanaActiveUsers',
              'billingOnCallActiveUsers',
              'currentActiveUsers',
              'currentActiveAdminUsers',
              'currentActiveEditorUsers',
              'currentActiveViewerUsers',
            ]),
          ),
          plan: Schema.optionalKey(
            Schema.Literals([
              'free',
              'free-trial',
              'gcloud',
              'enterprise',
              'advanced',
              'payg',
              'fedramp',
              'trial',
              'logsdemo',
              'starter',
              'starter-prom',
              'basic',
              'basic-prom',
              'bundled',
              'fog',
            ]),
          ),
          planIn: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'free',
                'free-trial',
                'gcloud',
                'enterprise',
                'advanced',
                'payg',
                'fedramp',
                'trial',
                'logsdemo',
                'starter',
                'starter-prom',
                'basic',
                'basic-prom',
                'bundled',
                'fog',
              ]),
            ),
          ),
          planNot: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          slugIn: Schema.optionalKey(Schema.Array(Schema.String)),
          url: Schema.optionalKey(Schema.String),
          urlIn: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInstances200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FormattedApiOrgPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdCheckVisibility: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slugOrId: Schema.String,
          billing: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          privacy: Schema.optionalKey(Schema.String),
          privacyIn: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrgMemberListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slugOrId: Schema.String,
          billing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          privacy: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          security: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          username: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedOrgMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedOrgMembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slugOrId: Schema.String,
          usernameOrId: Schema.String,
          billing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          defaultOrg: Schema.optionalKey(Schema.String),
          privacy: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          security: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedOrgMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsSlugOrIdMembersUsernameOrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsSlugOrIdSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FormattedApiOrgSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsSlugOrIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slugOrId: Schema.String,
          aiDataSharingOptOut: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          allowedInviteDomains: Schema.optionalKey(Schema.NullOr(Schema.String)),
          disableTokenExpirationEmails: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          maxTokenExpirationDays: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())),
          ),
          mfaAdminRecoveryOnly: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          mfaRequired: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedApiOrgSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
