import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrganizationExportCompactSchema, OrganizationExportRequestSchema } from '../components'

const t = initTRPC.create()

export const organizationExportsRouter = t.router({
  postOrganizationExports: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
              'created_at',
              'download_url',
              'organization',
              'organization.name',
              'state',
            ]),
          ),
          data: OrganizationExportRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: OrganizationExportCompactSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationExportsOrganizationExportGid: t.procedure
    .input(
      v.object({
        organization_export_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'created_at',
              'download_url',
              'organization',
              'organization.name',
              'state',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OrganizationExportCompactSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
