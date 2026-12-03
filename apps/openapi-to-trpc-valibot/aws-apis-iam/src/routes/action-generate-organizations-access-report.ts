import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGenerateOrganizationsAccessReportRouter = t.router({
  getActionGenerateOrganizationsAccessReport: t.procedure
    .input(
      v.object({
        EntityPath: v.pipe(
          v.string(),
          v.regex(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/),
          v.minCodePoints(19),
          v.maxCodePoints(427),
        ),
        OrganizationsPolicyId: v.optional(v.pipe(v.string(), v.regex(/^p-[0-9a-zA-Z_]{8,128}$/))),
        Action: v.literal('GenerateOrganizationsAccessReport'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGenerateOrganizationsAccessReport: t.procedure
    .input(
      v.object({
        Action: v.literal('GenerateOrganizationsAccessReport'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
