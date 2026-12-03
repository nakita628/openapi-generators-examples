import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrganizationExportCompactSchema, OrganizationExportRequestSchema } from '../components'

const t = initTRPC.create()

export const organizationExportsRouter = t.router({
  postOrganizationExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'download_url',
                'organization',
                'organization.name',
                'state',
              ]),
            ),
          ),
          data: Schema.optionalKey(OrganizationExportRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(OrganizationExportCompactSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationExportsOrganizationExportGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_export_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created_at',
                'download_url',
                'organization',
                'organization.name',
                'state',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(OrganizationExportCompactSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
