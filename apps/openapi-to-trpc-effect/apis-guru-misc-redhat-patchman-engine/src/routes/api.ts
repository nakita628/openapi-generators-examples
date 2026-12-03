import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ControllersAdvisoriesResponseSchema,
  ControllersAdvisoriesSystemsResponseSchema,
  ControllersAdvisoryDetailResponseSchema,
  ControllersAdvisoryInlineItemSchema,
  ControllersAdvisorySystemsResponseSchema,
  ControllersPackageDetailResponseSchema,
  ControllersPackageItemSchema,
  ControllersPackageSystemItemSchema,
  ControllersPackageSystemsResponseSchema,
  ControllersPackageVersionsResponseSchema,
  ControllersPackagesResponseSchema,
  ControllersSystemAdvisoriesDBLookupSchema,
  ControllersSystemAdvisoriesResponseSchema,
  ControllersSystemDetailResponseSchema,
  ControllersSystemInlineItemSchema,
  ControllersSystemPackageInlineSchema,
  ControllersSystemPackageResponseSchema,
  ControllersSystemsAdvisoriesRequestSchema,
  ControllersSystemsAdvisoriesResponseSchema,
  ControllersSystemsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiPatchV1Advisories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(
            Schema.Literals([
              'id',
              'name',
              'advisory_type',
              'synopsis',
              'public_date',
              'applicable_systems',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
          'filter[applicable_systems]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ControllersAdvisoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1AdvisoriesAdvisoryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ advisory_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ControllersAdvisoryDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1AdvisoriesAdvisoryIdSystems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          advisory_id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(
            Schema.Literals([
              'id',
              'display_name',
              'last_evaluation',
              'last_upload',
              'rhsa_count',
              'rhba_count',
              'rhea_count',
              'other_count',
              'stale',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[insights_id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[stale_timestamp]': Schema.optionalKey(Schema.String),
          'filter[stale_warning_timestamp]': Schema.optionalKey(Schema.String),
          'filter[culled_timestamp]': Schema.optionalKey(Schema.String),
          'filter[created]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ControllersAdvisorySystemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportAdvisories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
          'filter[applicable_systems]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ControllersAdvisoryInlineItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportAdvisoriesAdvisoryIdSystems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          advisory_id: Schema.String,
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[packages_installed]': Schema.optionalKey(Schema.String),
          'filter[packages_updatable]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(Schema.Array(Schema.String)),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ControllersSystemInlineItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportPackages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.Literals(['id', 'name', 'systems_installed', 'systems_updatable']),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[systems_installed]': Schema.optionalKey(Schema.String),
          'filter[systems_updatable]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ControllersPackageItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportPackagesPackageNameSystems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          package_name: Schema.String,
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(Schema.Array(Schema.String)),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ControllersPackageSystemItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[packages_installed]': Schema.optionalKey(Schema.String),
          'filter[packages_updatable]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(Schema.Array(Schema.String)),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ControllersSystemInlineItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystemsInventoryIdAdvisories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inventory_id: Schema.String,
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ControllersSystemAdvisoriesDBLookupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystemsInventoryIdPackages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inventory_id: Schema.String,
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[evra]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
          'filter[updatable]': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ControllersSystemPackageInlineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1Packages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(
            Schema.Literals(['id', 'name', 'systems_installed', 'systems_updatable']),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[systems_installed]': Schema.optionalKey(Schema.String),
          'filter[systems_updatable]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ControllersPackagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ControllersPackageDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageNameSystems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          package_name: Schema.String,
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ControllersPackageSystemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageNameVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          package_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ControllersPackageVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1Systems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(
            Schema.Literals([
              'id',
              'display_name',
              'last_evaluation',
              'last_upload',
              'rhsa_count',
              'rhba_count',
              'rhea_count',
              'other_count',
              'stale',
              'packages_installed',
              'packages_updatable',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[insights_id]': Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[packages_installed]': Schema.optionalKey(Schema.String),
          'filter[packages_updatable]': Schema.optionalKey(Schema.String),
          'filter[stale_timestamp]': Schema.optionalKey(Schema.String),
          'filter[stale_warning_timestamp]': Schema.optionalKey(Schema.String),
          'filter[culled_timestamp]': Schema.optionalKey(Schema.String),
          'filter[created]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ControllersSystemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ControllersSystemDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatchV1SystemsInventoryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryIdAdvisories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inventory_id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(
            Schema.Literals(['id', 'name', 'type', 'synopsis', 'public_date']),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ControllersSystemAdvisoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryIdPackages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inventory_id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[evra]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
          'filter[updatable]': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ControllersSystemPackageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatchV1ViewsAdvisoriesSystems: t.procedure
    .input(Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesRequestSchema))
    .output(Schema.toStandardSchemaV1(ControllersAdvisoriesSystemsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatchV1ViewsSystemsAdvisories: t.procedure
    .input(Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesRequestSchema))
    .output(Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
