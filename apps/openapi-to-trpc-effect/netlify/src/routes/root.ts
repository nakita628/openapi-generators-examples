import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BuildStatusSchema, MemberSchema, SiteSchema, SiteSetupSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAccountIdBuildsStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BuildStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          account_slug: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SiteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSlugSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_dns: Schema.optionalKey(Schema.Boolean),
          account_slug: Schema.String,
          body: SiteSetupSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(MemberSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSlugMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_slug: Schema.String,
          role: Schema.optionalKey(
            Schema.Literals(['Owner', 'Developer', 'Billing Admin', 'Reviewer']),
          ),
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MemberSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountSlugMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_slug: Schema.String,
          member_id: Schema.String,
          role: Schema.optionalKey(
            Schema.Literals(['Owner', 'Developer', 'Billing Admin', 'Reviewer']),
          ),
          site_access: Schema.optionalKey(Schema.Literals(['all', 'none', 'selected'])),
          site_ids: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountSlugMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
