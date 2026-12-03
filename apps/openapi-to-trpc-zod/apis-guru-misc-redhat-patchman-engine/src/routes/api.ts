import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z
          .enum(['id', 'name', 'advisory_type', 'synopsis', 'public_date', 'applicable_systems'])
          .exactOptional(),
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[public_date]': z.string().exactOptional(),
        'filter[synopsis]': z.string().exactOptional(),
        'filter[advisory_type]': z.string().exactOptional(),
        'filter[severity]': z.string().exactOptional(),
        'filter[applicable_systems]': z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(ControllersAdvisoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1AdvisoriesAdvisoryId: t.procedure
    .input(z.object({ advisory_id: z.string() }))
    .output(ControllersAdvisoryDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1AdvisoriesAdvisoryIdSystems: t.procedure
    .input(
      z.object({
        advisory_id: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z
          .enum([
            'id',
            'display_name',
            'last_evaluation',
            'last_upload',
            'rhsa_count',
            'rhba_count',
            'rhea_count',
            'other_count',
            'stale',
          ])
          .exactOptional(),
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[insights_id]': z.string().exactOptional(),
        'filter[display_name]': z.string().exactOptional(),
        'filter[last_evaluation]': z.string().exactOptional(),
        'filter[last_upload]': z.string().exactOptional(),
        'filter[rhsa_count]': z.string().exactOptional(),
        'filter[rhba_count]': z.string().exactOptional(),
        'filter[rhea_count]': z.string().exactOptional(),
        'filter[other_count]': z.string().exactOptional(),
        'filter[stale]': z.string().exactOptional(),
        'filter[stale_timestamp]': z.string().exactOptional(),
        'filter[stale_warning_timestamp]': z.string().exactOptional(),
        'filter[culled_timestamp]': z.string().exactOptional(),
        'filter[created]': z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(ControllersAdvisorySystemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportAdvisories: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[public_date]': z.string().exactOptional(),
        'filter[synopsis]': z.string().exactOptional(),
        'filter[advisory_type]': z.string().exactOptional(),
        'filter[severity]': z.string().exactOptional(),
        'filter[applicable_systems]': z.string().exactOptional(),
      }),
    )
    .output(z.array(ControllersAdvisoryInlineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportAdvisoriesAdvisoryIdSystems: t.procedure
    .input(
      z.object({
        advisory_id: z.string(),
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[display_name]': z.string().exactOptional(),
        'filter[last_evaluation]': z.string().exactOptional(),
        'filter[last_upload]': z.string().exactOptional(),
        'filter[rhsa_count]': z.string().exactOptional(),
        'filter[rhba_count]': z.string().exactOptional(),
        'filter[rhea_count]': z.string().exactOptional(),
        'filter[other_count]': z.string().exactOptional(),
        'filter[stale]': z.string().exactOptional(),
        'filter[packages_installed]': z.string().exactOptional(),
        'filter[packages_updatable]': z.string().exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z.array(z.string()).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(ControllersSystemInlineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportPackages: t.procedure
    .input(
      z.object({
        sort: z.enum(['id', 'name', 'systems_installed', 'systems_updatable']).exactOptional(),
        search: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[systems_installed]': z.string().exactOptional(),
        'filter[systems_updatable]': z.string().exactOptional(),
        'filter[summary]': z.string().exactOptional(),
      }),
    )
    .output(z.array(ControllersPackageItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportPackagesPackageNameSystems: t.procedure
    .input(
      z.object({
        package_name: z.string(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z.array(z.string()).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(ControllersPackageSystemItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystems: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[display_name]': z.string().exactOptional(),
        'filter[last_evaluation]': z.string().exactOptional(),
        'filter[last_upload]': z.string().exactOptional(),
        'filter[rhsa_count]': z.string().exactOptional(),
        'filter[rhba_count]': z.string().exactOptional(),
        'filter[rhea_count]': z.string().exactOptional(),
        'filter[other_count]': z.string().exactOptional(),
        'filter[stale]': z.string().exactOptional(),
        'filter[packages_installed]': z.string().exactOptional(),
        'filter[packages_updatable]': z.string().exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z.array(z.string()).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(ControllersSystemInlineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystemsInventoryIdAdvisories: t.procedure
    .input(
      z.object({
        inventory_id: z.string(),
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[public_date]': z.string().exactOptional(),
        'filter[synopsis]': z.string().exactOptional(),
        'filter[advisory_type]': z.string().exactOptional(),
        'filter[severity]': z.string().exactOptional(),
      }),
    )
    .output(z.array(ControllersSystemAdvisoriesDBLookupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystemsInventoryIdPackages: t.procedure
    .input(
      z.object({
        inventory_id: z.string(),
        search: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[evra]': z.string().exactOptional(),
        'filter[summary]': z.string().exactOptional(),
        'filter[updatable]': z.boolean().exactOptional(),
      }),
    )
    .output(z.array(ControllersSystemPackageInlineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1Packages: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.enum(['id', 'name', 'systems_installed', 'systems_updatable']).exactOptional(),
        search: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[systems_installed]': z.string().exactOptional(),
        'filter[systems_updatable]': z.string().exactOptional(),
        'filter[summary]': z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(ControllersPackagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageName: t.procedure
    .input(z.object({ package_name: z.string() }))
    .output(ControllersPackageDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageNameSystems: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        package_name: z.string(),
        tags: z.array(z.string()).exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(ControllersPackageSystemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageNameVersions: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        package_name: z.string(),
      }),
    )
    .output(ControllersPackageVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1Systems: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z
          .enum([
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
          ])
          .exactOptional(),
        search: z.string().exactOptional(),
        'filter[insights_id]': z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[display_name]': z.string().exactOptional(),
        'filter[last_evaluation]': z.string().exactOptional(),
        'filter[last_upload]': z.string().exactOptional(),
        'filter[rhsa_count]': z.string().exactOptional(),
        'filter[rhba_count]': z.string().exactOptional(),
        'filter[rhea_count]': z.string().exactOptional(),
        'filter[other_count]': z.string().exactOptional(),
        'filter[stale]': z.string().exactOptional(),
        'filter[packages_installed]': z.string().exactOptional(),
        'filter[packages_updatable]': z.string().exactOptional(),
        'filter[stale_timestamp]': z.string().exactOptional(),
        'filter[stale_warning_timestamp]': z.string().exactOptional(),
        'filter[culled_timestamp]': z.string().exactOptional(),
        'filter[created]': z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        'filter[system_profile][sap_system]': z.string().exactOptional(),
        'filter[system_profile][sap_sids][in]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(ControllersSystemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryId: t.procedure
    .input(z.object({ inventory_id: z.string() }))
    .output(ControllersSystemDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatchV1SystemsInventoryId: t.procedure
    .input(z.object({ inventory_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryIdAdvisories: t.procedure
    .input(
      z.object({
        inventory_id: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        sort: z.enum(['id', 'name', 'type', 'synopsis', 'public_date']).exactOptional(),
        search: z.string().exactOptional(),
        'filter[id]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[public_date]': z.string().exactOptional(),
        'filter[synopsis]': z.string().exactOptional(),
        'filter[advisory_type]': z.string().exactOptional(),
        'filter[severity]': z.string().exactOptional(),
      }),
    )
    .output(ControllersSystemAdvisoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryIdPackages: t.procedure
    .input(
      z.object({
        inventory_id: z.string(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        search: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[description]': z.string().exactOptional(),
        'filter[evra]': z.string().exactOptional(),
        'filter[summary]': z.string().exactOptional(),
        'filter[updatable]': z.boolean().exactOptional(),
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
