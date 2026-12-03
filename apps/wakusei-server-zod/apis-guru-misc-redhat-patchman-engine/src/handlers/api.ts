import { os } from '@orpc/server'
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

export const getApiPatchV1Advisories = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/advisories',
    summary: 'Show me all applicable advisories for all my systems',
    description: 'Show me all applicable advisories for all my systems',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'filter[system_profile][sap_system]': z.string().exactOptional(),
      'filter[system_profile][sap_sids][in]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(ControllersAdvisoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1AdvisoriesAdvisoryId = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/advisories/{advisory_id}',
    summary: 'Show me details an advisory by given advisory name',
    description: 'Show me details an advisory by given advisory name',
  })
  .input(z.object({ advisory_id: z.string() }))
  .output(ControllersAdvisoryDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1AdvisoriesAdvisoryIdSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/advisories/{advisory_id}/systems',
    summary: 'Show me systems on which the given advisory is applicable',
    description: 'Show me systems on which the given advisory is applicable',
  })
  .input(
    z.object({
      advisory_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'filter[system_profile][sap_system]': z.string().exactOptional(),
      'filter[system_profile][sap_sids][in]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(ControllersAdvisorySystemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportAdvisories = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/advisories',
    summary: 'Export applicable advisories for all my systems',
    description: 'Export applicable advisories for all my systems',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportAdvisoriesAdvisoryIdSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/advisories/{advisory_id}/systems',
    summary: 'Export systems for my account',
    description: 'Export systems for my account',
  })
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
      'filter[system_profile][sap_sids][in]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ControllersSystemInlineItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportPackages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/packages',
    summary: 'Show me all installed packages across my systems',
    description: 'Show me all installed packages across my systems',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportPackagesPackageNameSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/packages/{package_name}/systems',
    summary: 'Show me all my systems which have a package installed',
    description: 'Show me all my systems which have a package installed',
  })
  .input(
    z.object({
      package_name: z.string(),
      'filter[system_profile][sap_system]': z.string().exactOptional(),
      'filter[system_profile][sap_sids][in]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ControllersPackageSystemItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/systems',
    summary: 'Export systems for my account',
    description: 'Export systems for my account',
  })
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
      'filter[system_profile][sap_sids][in]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ControllersSystemInlineItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportSystemsInventoryIdAdvisories = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/systems/{inventory_id}/advisories',
    summary: 'Export applicable advisories for all my systems',
    description: 'Export applicable advisories for all my systems',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportSystemsInventoryIdPackages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/systems/{inventory_id}/packages',
    summary: 'Show me details about a system packages by given inventory id',
    description: 'Show me details about a system packages by given inventory id',
  })
  .input(
    z.object({
      inventory_id: z.string(),
      search: z.string().exactOptional(),
      'filter[name]': z.string().exactOptional(),
      'filter[description]': z.string().exactOptional(),
      'filter[evra]': z.string().exactOptional(),
      'filter[summary]': z.string().exactOptional(),
      'filter[updatable]': z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(ControllersSystemPackageInlineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1Packages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/packages/',
    summary: 'Show me all installed packages across my systems',
    description: 'Show me all installed packages across my systems',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.enum(['id', 'name', 'systems_installed', 'systems_updatable']).exactOptional(),
      search: z.string().exactOptional(),
      'filter[name]': z.string().exactOptional(),
      'filter[systems_installed]': z.string().exactOptional(),
      'filter[systems_updatable]': z.string().exactOptional(),
      'filter[summary]': z.string().exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'filter[system_profile][sap_system]': z.string().exactOptional(),
      'filter[system_profile][sap_sids][in]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(ControllersPackagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1PackagesPackageName = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/packages/{package_name}',
    summary: 'Show me metadata of selected package',
    description: 'Show me metadata of selected package',
  })
  .input(z.object({ package_name: z.string() }))
  .output(ControllersPackageDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1PackagesPackageNameSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/packages/{package_name}/systems',
    summary: 'Show me all my systems which have a package installed',
    description: 'Show me all my systems which have a package installed',
  })
  .input(
    z.object({
      package_name: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'filter[system_profile][sap_system]': z.string().exactOptional(),
      'filter[system_profile][sap_sids][in]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(ControllersPackageSystemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1PackagesPackageNameVersions = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/packages/{package_name}/versions',
    summary: 'Show me all package versions installed on some system',
    description: 'Show me all package versions installed on some system',
  })
  .input(
    z.object({
      package_name: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(ControllersPackageVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1Systems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/systems',
    summary: 'Show me all my systems',
    description: 'Show me all my systems',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'filter[system_profile][sap_system]': z.string().exactOptional(),
      'filter[system_profile][sap_sids][in]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(ControllersSystemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1SystemsInventoryId = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/systems/{inventory_id}',
    summary: 'Show me details about a system by given inventory id',
    description: 'Show me details about a system by given inventory id',
  })
  .input(z.object({ inventory_id: z.string() }))
  .output(ControllersSystemDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPatchV1SystemsInventoryId = os
  .route({
    method: 'DELETE',
    path: '/api/patch/v1/systems/{inventory_id}',
    summary: 'Delete system by inventory id',
    description: 'Delete system by inventory id',
    successDescription: 'Ok',
  })
  .input(z.object({ inventory_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1SystemsInventoryIdAdvisories = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/systems/{inventory_id}/advisories',
    summary: 'Show me advisories for a system by given inventory id',
    description: 'Show me advisories for a system by given inventory id',
  })
  .input(
    z.object({
      inventory_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1SystemsInventoryIdPackages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/systems/{inventory_id}/packages',
    summary: 'Show me details about a system packages by given inventory id',
    description: 'Show me details about a system packages by given inventory id',
  })
  .input(
    z.object({
      inventory_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      'filter[name]': z.string().exactOptional(),
      'filter[description]': z.string().exactOptional(),
      'filter[evra]': z.string().exactOptional(),
      'filter[summary]': z.string().exactOptional(),
      'filter[updatable]': z.stringbool().exactOptional(),
    }),
  )
  .output(ControllersSystemPackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatchV1ViewsAdvisoriesSystems = os
  .route({
    method: 'POST',
    path: '/api/patch/v1/views/advisories/systems',
    summary: 'View advisory-system pairs for selected systems and advisories',
    description: 'View advisory-system pairs for selected systems and advisories',
  })
  .input(ControllersSystemsAdvisoriesRequestSchema)
  .output(ControllersAdvisoriesSystemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatchV1ViewsSystemsAdvisories = os
  .route({
    method: 'POST',
    path: '/api/patch/v1/views/systems/advisories',
    summary: 'View system-advisory pairs for selected systems and advisories',
    description: 'View system-advisory pairs for selected systems and advisories',
  })
  .input(ControllersSystemsAdvisoriesRequestSchema)
  .output(ControllersSystemsAdvisoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
