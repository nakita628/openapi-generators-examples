import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BuildStatusSchema, MemberSchema, SiteSchema, SiteSetupSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAccountIdBuildsStatus: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(v.array(BuildStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugSites: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        account_slug: v.string(),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSlugSites: t.procedure
    .input(
      v.object({
        configure_dns: v.optional(v.boolean()),
        account_slug: v.string(),
        body: SiteSetupSchema,
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugMembers: t.procedure
    .input(v.object({ account_slug: v.string() }))
    .output(v.array(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSlugMembers: t.procedure
    .input(
      v.object({
        account_slug: v.string(),
        role: v.optional(v.picklist(['Owner', 'Developer', 'Billing Admin', 'Reviewer'])),
        email: v.optional(v.string()),
      }),
    )
    .output(v.array(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugMembersMemberId: t.procedure
    .input(v.object({ account_slug: v.string(), member_id: v.string() }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountSlugMembersMemberId: t.procedure
    .input(
      v.object({
        account_slug: v.string(),
        member_id: v.string(),
        role: v.optional(v.picklist(['Owner', 'Developer', 'Billing Admin', 'Reviewer'])),
        site_access: v.optional(v.picklist(['all', 'none', 'selected'])),
        site_ids: v.optional(v.array(v.string())),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountSlugMembersMemberId: t.procedure
    .input(v.object({ account_slug: v.string(), member_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
