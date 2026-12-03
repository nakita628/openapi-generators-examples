import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrganizationExportCompactSchema, OrganizationExportRequestSchema } from '../components'

const t = initTRPC.create()

export const organizationExportsRouter = t.router({
  postOrganizationExports: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum(['created_at', 'download_url', 'organization', 'organization.name', 'state']),
          )
          .exactOptional(),
        data: OrganizationExportRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: OrganizationExportCompactSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationExportsOrganizationExportGid: t.procedure
    .input(
      z.object({
        organization_export_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum(['created_at', 'download_url', 'organization', 'organization.name', 'state']),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: OrganizationExportCompactSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
