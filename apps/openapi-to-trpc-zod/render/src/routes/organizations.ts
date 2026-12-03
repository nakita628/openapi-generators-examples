import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AuditLogWithCursorSchema } from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrgIdAuditLogs: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T00:00:00Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-12-31T23:59:59Z'] })
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(1000)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(AuditLogWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
