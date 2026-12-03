import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginatedAuditLogsSchema } from '../components'

const t = initTRPC.create()

export const auditRouter = t.router({
  getAuditOrganizationsOrganizationId: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        page: z.number().min(1).default(1).exactOptional(),
        limit: z.number().min(1).max(200).default(100).exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(PaginatedAuditLogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
