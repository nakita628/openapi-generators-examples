import { os } from '@orpc/server'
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

export const getApiPatchV1Advisories = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/advisories',
    summary: 'Show me all applicable advisories for all my systems',
    description: 'Show me all applicable advisories for all my systems',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.picklist([
          'id',
          'name',
          'advisory_type',
          'synopsis',
          'public_date',
          'applicable_systems',
        ]),
      ),
      search: v.optional(v.string()),
      'filter[id]': v.optional(v.string()),
      'filter[description]': v.optional(v.string()),
      'filter[public_date]': v.optional(v.string()),
      'filter[synopsis]': v.optional(v.string()),
      'filter[advisory_type]': v.optional(v.string()),
      'filter[severity]': v.optional(v.string()),
      'filter[applicable_systems]': v.optional(v.string()),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'filter[system_profile][sap_system]': v.optional(v.string()),
      'filter[system_profile][sap_sids][in]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ advisory_id: v.string() }))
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
    v.object({
      advisory_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'filter[system_profile][sap_system]': v.optional(v.string()),
      'filter[system_profile][sap_sids][in]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      search: v.optional(v.string()),
      'filter[id]': v.optional(v.string()),
      'filter[description]': v.optional(v.string()),
      'filter[public_date]': v.optional(v.string()),
      'filter[synopsis]': v.optional(v.string()),
      'filter[advisory_type]': v.optional(v.string()),
      'filter[severity]': v.optional(v.string()),
      'filter[applicable_systems]': v.optional(v.string()),
    }),
  )
  .output(v.array(ControllersAdvisoryInlineItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportAdvisoriesAdvisoryIdSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/advisories/{advisory_id}/systems',
    summary: 'Export systems for my account',
    description: 'Export systems for my account',
  })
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
      'filter[system_profile][sap_sids][in]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(ControllersSystemInlineItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportPackages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/packages',
    summary: 'Show me all installed packages across my systems',
    description: 'Show me all installed packages across my systems',
  })
  .input(
    v.object({
      sort: v.optional(v.picklist(['id', 'name', 'systems_installed', 'systems_updatable'])),
      search: v.optional(v.string()),
      'filter[name]': v.optional(v.string()),
      'filter[systems_installed]': v.optional(v.string()),
      'filter[systems_updatable]': v.optional(v.string()),
      'filter[summary]': v.optional(v.string()),
    }),
  )
  .output(v.array(ControllersPackageItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportPackagesPackageNameSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/packages/{package_name}/systems',
    summary: 'Show me all my systems which have a package installed',
    description: 'Show me all my systems which have a package installed',
  })
  .input(
    v.object({
      package_name: v.string(),
      'filter[system_profile][sap_system]': v.optional(v.string()),
      'filter[system_profile][sap_sids][in]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(ControllersPackageSystemItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/systems',
    summary: 'Export systems for my account',
    description: 'Export systems for my account',
  })
  .input(
    v.object({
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
      'filter[system_profile][sap_sids][in]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(ControllersSystemInlineItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportSystemsInventoryIdAdvisories = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/systems/{inventory_id}/advisories',
    summary: 'Export applicable advisories for all my systems',
    description: 'Export applicable advisories for all my systems',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportSystemsInventoryIdPackages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/systems/{inventory_id}/packages',
    summary: 'Show me details about a system packages by given inventory id',
    description: 'Show me details about a system packages by given inventory id',
  })
  .input(
    v.object({
      inventory_id: v.string(),
      search: v.optional(v.string()),
      'filter[name]': v.optional(v.string()),
      'filter[description]': v.optional(v.string()),
      'filter[evra]': v.optional(v.string()),
      'filter[summary]': v.optional(v.string()),
      'filter[updatable]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(ControllersSystemPackageInlineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1Packages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/packages/',
    summary: 'Show me all installed packages across my systems',
    description: 'Show me all installed packages across my systems',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.picklist(['id', 'name', 'systems_installed', 'systems_updatable'])),
      search: v.optional(v.string()),
      'filter[name]': v.optional(v.string()),
      'filter[systems_installed]': v.optional(v.string()),
      'filter[systems_updatable]': v.optional(v.string()),
      'filter[summary]': v.optional(v.string()),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'filter[system_profile][sap_system]': v.optional(v.string()),
      'filter[system_profile][sap_sids][in]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ package_name: v.string() }))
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
    v.object({
      package_name: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'filter[system_profile][sap_system]': v.optional(v.string()),
      'filter[system_profile][sap_sids][in]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      package_name: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
          'packages_installed',
          'packages_updatable',
        ]),
      ),
      search: v.optional(v.string()),
      'filter[insights_id]': v.optional(v.string()),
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
      'filter[stale_timestamp]': v.optional(v.string()),
      'filter[stale_warning_timestamp]': v.optional(v.string()),
      'filter[culled_timestamp]': v.optional(v.string()),
      'filter[created]': v.optional(v.string()),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'filter[system_profile][sap_system]': v.optional(v.string()),
      'filter[system_profile][sap_sids][in]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ inventory_id: v.string() }))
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
  .input(v.object({ inventory_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1SystemsInventoryIdAdvisories = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/systems/{inventory_id}/advisories',
    summary: 'Show me advisories for a system by given inventory id',
    description: 'Show me advisories for a system by given inventory id',
  })
  .input(
    v.object({
      inventory_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1SystemsInventoryIdPackages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/systems/{inventory_id}/packages',
    summary: 'Show me details about a system packages by given inventory id',
    description: 'Show me details about a system packages by given inventory id',
  })
  .input(
    v.object({
      inventory_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      'filter[name]': v.optional(v.string()),
      'filter[description]': v.optional(v.string()),
      'filter[evra]': v.optional(v.string()),
      'filter[summary]': v.optional(v.string()),
      'filter[updatable]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
