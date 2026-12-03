import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          sort: v.picklist([
            'id',
            'name',
            'advisory_type',
            'synopsis',
            'public_date',
            'applicable_systems',
          ]),
          search: v.string(),
          'filter[id]': v.string(),
          'filter[description]': v.string(),
          'filter[public_date]': v.string(),
          'filter[synopsis]': v.string(),
          'filter[advisory_type]': v.string(),
          'filter[severity]': v.string(),
          'filter[applicable_systems]': v.string(),
          tags: v.array(v.string()),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.array(v.string()),
        }),
      ),
    )
    .output(ControllersAdvisoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1AdvisoriesAdvisoryId: t.procedure
    .input(v.object({ advisory_id: v.string() }))
    .output(ControllersAdvisoryDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1AdvisoriesAdvisoryIdSystems: t.procedure
    .input(
      v.object({
        advisory_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(
          v.picklist([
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
        search: v.optional(v.string()),
        'filter[id]': v.optional(v.string()),
        'filter[insights_id]': v.optional(v.string()),
        'filter[display_name]': v.optional(v.string()),
        'filter[last_evaluation]': v.optional(v.string()),
        'filter[last_upload]': v.optional(v.string()),
        'filter[rhsa_count]': v.optional(v.string()),
        'filter[rhba_count]': v.optional(v.string()),
        'filter[rhea_count]': v.optional(v.string()),
        'filter[other_count]': v.optional(v.string()),
        'filter[stale]': v.optional(v.string()),
        'filter[stale_timestamp]': v.optional(v.string()),
        'filter[stale_warning_timestamp]': v.optional(v.string()),
        'filter[culled_timestamp]': v.optional(v.string()),
        'filter[created]': v.optional(v.string()),
        tags: v.optional(v.array(v.string())),
        'filter[system_profile][sap_system]': v.optional(v.string()),
        'filter[system_profile][sap_sids][in]': v.optional(v.array(v.string())),
      }),
    )
    .output(ControllersAdvisorySystemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportAdvisories: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          'filter[id]': v.string(),
          'filter[description]': v.string(),
          'filter[public_date]': v.string(),
          'filter[synopsis]': v.string(),
          'filter[advisory_type]': v.string(),
          'filter[severity]': v.string(),
          'filter[applicable_systems]': v.string(),
        }),
      ),
    )
    .output(v.array(ControllersAdvisoryInlineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportAdvisoriesAdvisoryIdSystems: t.procedure
    .input(
      v.object({
        advisory_id: v.string(),
        search: v.optional(v.string()),
        'filter[id]': v.optional(v.string()),
        'filter[display_name]': v.optional(v.string()),
        'filter[last_evaluation]': v.optional(v.string()),
        'filter[last_upload]': v.optional(v.string()),
        'filter[rhsa_count]': v.optional(v.string()),
        'filter[rhba_count]': v.optional(v.string()),
        'filter[rhea_count]': v.optional(v.string()),
        'filter[other_count]': v.optional(v.string()),
        'filter[stale]': v.optional(v.string()),
        'filter[packages_installed]': v.optional(v.string()),
        'filter[packages_updatable]': v.optional(v.string()),
        'filter[system_profile][sap_system]': v.optional(v.string()),
        'filter[system_profile][sap_sids][in]': v.optional(v.array(v.string())),
        tags: v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(ControllersSystemInlineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportPackages: t.procedure
    .input(
      v.partial(
        v.object({
          sort: v.picklist(['id', 'name', 'systems_installed', 'systems_updatable']),
          search: v.string(),
          'filter[name]': v.string(),
          'filter[systems_installed]': v.string(),
          'filter[systems_updatable]': v.string(),
          'filter[summary]': v.string(),
        }),
      ),
    )
    .output(v.array(ControllersPackageItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportPackagesPackageNameSystems: t.procedure
    .input(
      v.object({
        package_name: v.string(),
        'filter[system_profile][sap_system]': v.optional(v.string()),
        'filter[system_profile][sap_sids][in]': v.optional(v.array(v.string())),
        tags: v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(ControllersPackageSystemItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystems: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          'filter[id]': v.string(),
          'filter[display_name]': v.string(),
          'filter[last_evaluation]': v.string(),
          'filter[last_upload]': v.string(),
          'filter[rhsa_count]': v.string(),
          'filter[rhba_count]': v.string(),
          'filter[rhea_count]': v.string(),
          'filter[other_count]': v.string(),
          'filter[stale]': v.string(),
          'filter[packages_installed]': v.string(),
          'filter[packages_updatable]': v.string(),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.array(v.string()),
          tags: v.array(v.string()),
        }),
      ),
    )
    .output(v.array(ControllersSystemInlineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystemsInventoryIdAdvisories: t.procedure
    .input(
      v.object({
        inventory_id: v.string(),
        search: v.optional(v.string()),
        'filter[id]': v.optional(v.string()),
        'filter[description]': v.optional(v.string()),
        'filter[public_date]': v.optional(v.string()),
        'filter[synopsis]': v.optional(v.string()),
        'filter[advisory_type]': v.optional(v.string()),
        'filter[severity]': v.optional(v.string()),
      }),
    )
    .output(v.array(ControllersSystemAdvisoriesDBLookupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystemsInventoryIdPackages: t.procedure
    .input(
      v.object({
        inventory_id: v.string(),
        search: v.optional(v.string()),
        'filter[name]': v.optional(v.string()),
        'filter[description]': v.optional(v.string()),
        'filter[evra]': v.optional(v.string()),
        'filter[summary]': v.optional(v.string()),
        'filter[updatable]': v.optional(v.boolean()),
      }),
    )
    .output(v.array(ControllersSystemPackageInlineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1Packages: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          sort: v.picklist(['id', 'name', 'systems_installed', 'systems_updatable']),
          search: v.string(),
          'filter[name]': v.string(),
          'filter[systems_installed]': v.string(),
          'filter[systems_updatable]': v.string(),
          'filter[summary]': v.string(),
          tags: v.array(v.string()),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.array(v.string()),
        }),
      ),
    )
    .output(ControllersPackagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageName: t.procedure
    .input(v.object({ package_name: v.string() }))
    .output(ControllersPackageDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageNameSystems: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        package_name: v.string(),
        tags: v.optional(v.array(v.string())),
        'filter[system_profile][sap_system]': v.optional(v.string()),
        'filter[system_profile][sap_sids][in]': v.optional(v.array(v.string())),
      }),
    )
    .output(ControllersPackageSystemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageNameVersions: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        package_name: v.string(),
      }),
    )
    .output(ControllersPackageVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1Systems: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          sort: v.picklist([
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
          search: v.string(),
          'filter[insights_id]': v.string(),
          'filter[id]': v.string(),
          'filter[display_name]': v.string(),
          'filter[last_evaluation]': v.string(),
          'filter[last_upload]': v.string(),
          'filter[rhsa_count]': v.string(),
          'filter[rhba_count]': v.string(),
          'filter[rhea_count]': v.string(),
          'filter[other_count]': v.string(),
          'filter[stale]': v.string(),
          'filter[packages_installed]': v.string(),
          'filter[packages_updatable]': v.string(),
          'filter[stale_timestamp]': v.string(),
          'filter[stale_warning_timestamp]': v.string(),
          'filter[culled_timestamp]': v.string(),
          'filter[created]': v.string(),
          tags: v.array(v.string()),
          'filter[system_profile][sap_system]': v.string(),
          'filter[system_profile][sap_sids][in]': v.array(v.string()),
        }),
      ),
    )
    .output(ControllersSystemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryId: t.procedure
    .input(v.object({ inventory_id: v.string() }))
    .output(ControllersSystemDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatchV1SystemsInventoryId: t.procedure
    .input(v.object({ inventory_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryIdAdvisories: t.procedure
    .input(
      v.object({
        inventory_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.picklist(['id', 'name', 'type', 'synopsis', 'public_date'])),
        search: v.optional(v.string()),
        'filter[id]': v.optional(v.string()),
        'filter[description]': v.optional(v.string()),
        'filter[public_date]': v.optional(v.string()),
        'filter[synopsis]': v.optional(v.string()),
        'filter[advisory_type]': v.optional(v.string()),
        'filter[severity]': v.optional(v.string()),
      }),
    )
    .output(ControllersSystemAdvisoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryIdPackages: t.procedure
    .input(
      v.object({
        inventory_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        search: v.optional(v.string()),
        'filter[name]': v.optional(v.string()),
        'filter[description]': v.optional(v.string()),
        'filter[evra]': v.optional(v.string()),
        'filter[summary]': v.optional(v.string()),
        'filter[updatable]': v.optional(v.boolean()),
      }),
    )
    .output(ControllersSystemPackageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatchV1ViewsAdvisoriesSystems: t.procedure
    .input(ControllersSystemsAdvisoriesRequestSchema)
    .output(ControllersAdvisoriesSystemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatchV1ViewsSystemsAdvisories: t.procedure
    .input(ControllersSystemsAdvisoriesRequestSchema)
    .output(ControllersSystemsAdvisoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
