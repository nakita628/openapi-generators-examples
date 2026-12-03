import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetOrganizationsAccessReportRouter = t.router({
  getActionGetOrganizationsAccessReport: t.procedure
    .input(
      z.object({
        JobId: z.string().length(36),
        MaxItems: z.int().min(1).max(1000).exactOptional(),
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        SortKey: z
          .enum([
            'SERVICE_NAMESPACE_ASCENDING',
            'SERVICE_NAMESPACE_DESCENDING',
            'LAST_AUTHENTICATED_TIME_ASCENDING',
            'LAST_AUTHENTICATED_TIME_DESCENDING',
          ])
          .exactOptional(),
        Action: z.literal('GetOrganizationsAccessReport'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetOrganizationsAccessReport: t.procedure
    .input(
      z.object({
        Action: z.literal('GetOrganizationsAccessReport'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
