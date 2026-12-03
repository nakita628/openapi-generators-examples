import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGenerateOrganizationsAccessReportRouter = t.router({
  getActionGenerateOrganizationsAccessReport: t.procedure
    .input(
      z.object({
        EntityPath: z
          .string()
          .regex(/^o-[0-9a-z]{10,32}\/r-[0-9a-z]{4,32}[0-9a-z-\/]*/)
          .min(19)
          .max(427),
        OrganizationsPolicyId: z
          .string()
          .regex(/^p-[0-9a-zA-Z_]{8,128}$/)
          .exactOptional(),
        Action: z.literal('GenerateOrganizationsAccessReport'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGenerateOrganizationsAccessReport: t.procedure
    .input(
      z.object({
        Action: z.literal('GenerateOrganizationsAccessReport'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
