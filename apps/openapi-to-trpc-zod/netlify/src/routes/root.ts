import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BuildStatusSchema, MemberSchema, SiteSchema, SiteSetupSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getAccountIdBuildsStatus: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(z.array(BuildStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugSites: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        account_slug: z.string(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSlugSites: t.procedure
    .input(
      z.object({
        configure_dns: z.boolean().exactOptional(),
        account_slug: z.string(),
        body: SiteSetupSchema,
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugMembers: t.procedure
    .input(z.object({ account_slug: z.string() }))
    .output(z.array(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSlugMembers: t.procedure
    .input(
      z.object({
        account_slug: z.string(),
        role: z.enum(['Owner', 'Developer', 'Billing Admin', 'Reviewer']).exactOptional(),
        email: z.string().exactOptional(),
      }),
    )
    .output(z.array(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSlugMembersMemberId: t.procedure
    .input(z.object({ account_slug: z.string(), member_id: z.string() }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountSlugMembersMemberId: t.procedure
    .input(
      z.object({
        account_slug: z.string(),
        member_id: z.string(),
        role: z.enum(['Owner', 'Developer', 'Billing Admin', 'Reviewer']).exactOptional(),
        site_access: z.enum(['all', 'none', 'selected']).exactOptional(),
        site_ids: z.array(z.string()).exactOptional(),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountSlugMembersMemberId: t.procedure
    .input(z.object({ account_slug: z.string(), member_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
