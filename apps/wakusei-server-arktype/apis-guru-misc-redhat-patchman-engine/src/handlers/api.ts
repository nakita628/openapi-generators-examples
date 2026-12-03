import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type(
        "'id' | 'name' | 'advisory_type' | 'synopsis' | 'public_date' | 'applicable_systems'",
      ),
      'search?': type('string'),
      'filter[id]?': type('string'),
      'filter[description]?': type('string'),
      'filter[public_date]?': type('string'),
      'filter[synopsis]?': type('string'),
      'filter[advisory_type]?': type('string'),
      'filter[severity]?': type('string'),
      'filter[applicable_systems]?': type('string'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[system_profile][sap_system]?': type('string'),
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ advisory_id: type('string') }))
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
    type({
      advisory_id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type(
        "'id' | 'display_name' | 'last_evaluation' | 'last_upload' | 'rhsa_count' | 'rhba_count' | 'rhea_count' | 'other_count' | 'stale'",
      ),
      'search?': type('string'),
      'filter[id]?': type('string'),
      'filter[insights_id]?': type('string'),
      'filter[display_name]?': type('string'),
      'filter[last_evaluation]?': type('string'),
      'filter[last_upload]?': type('string'),
      'filter[rhsa_count]?': type('string'),
      'filter[rhba_count]?': type('string'),
      'filter[rhea_count]?': type('string'),
      'filter[other_count]?': type('string'),
      'filter[stale]?': type('string'),
      'filter[stale_timestamp]?': type('string'),
      'filter[stale_warning_timestamp]?': type('string'),
      'filter[culled_timestamp]?': type('string'),
      'filter[created]?': type('string'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[system_profile][sap_system]?': type('string'),
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'search?': type('string'),
      'filter[id]?': type('string'),
      'filter[description]?': type('string'),
      'filter[public_date]?': type('string'),
      'filter[synopsis]?': type('string'),
      'filter[advisory_type]?': type('string'),
      'filter[severity]?': type('string'),
      'filter[applicable_systems]?': type('string'),
    }),
  )
  .output(type(ControllersAdvisoryInlineItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportAdvisoriesAdvisoryIdSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/advisories/{advisory_id}/systems',
    summary: 'Export systems for my account',
    description: 'Export systems for my account',
  })
  .input(
    type({
      advisory_id: type('string'),
      'search?': type('string'),
      'filter[id]?': type('string'),
      'filter[display_name]?': type('string'),
      'filter[last_evaluation]?': type('string'),
      'filter[last_upload]?': type('string'),
      'filter[rhsa_count]?': type('string'),
      'filter[rhba_count]?': type('string'),
      'filter[rhea_count]?': type('string'),
      'filter[other_count]?': type('string'),
      'filter[stale]?': type('string'),
      'filter[packages_installed]?': type('string'),
      'filter[packages_updatable]?': type('string'),
      'filter[system_profile][sap_system]?': type('string'),
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(ControllersSystemInlineItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportPackages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/packages',
    summary: 'Show me all installed packages across my systems',
    description: 'Show me all installed packages across my systems',
  })
  .input(
    type({
      'sort?': type("'id' | 'name' | 'systems_installed' | 'systems_updatable'"),
      'search?': type('string'),
      'filter[name]?': type('string'),
      'filter[systems_installed]?': type('string'),
      'filter[systems_updatable]?': type('string'),
      'filter[summary]?': type('string'),
    }),
  )
  .output(type(ControllersPackageItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportPackagesPackageNameSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/packages/{package_name}/systems',
    summary: 'Show me all my systems which have a package installed',
    description: 'Show me all my systems which have a package installed',
  })
  .input(
    type({
      package_name: type('string'),
      'filter[system_profile][sap_system]?': type('string'),
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(ControllersPackageSystemItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportSystems = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/systems',
    summary: 'Export systems for my account',
    description: 'Export systems for my account',
  })
  .input(
    type({
      'search?': type('string'),
      'filter[id]?': type('string'),
      'filter[display_name]?': type('string'),
      'filter[last_evaluation]?': type('string'),
      'filter[last_upload]?': type('string'),
      'filter[rhsa_count]?': type('string'),
      'filter[rhba_count]?': type('string'),
      'filter[rhea_count]?': type('string'),
      'filter[other_count]?': type('string'),
      'filter[stale]?': type('string'),
      'filter[packages_installed]?': type('string'),
      'filter[packages_updatable]?': type('string'),
      'filter[system_profile][sap_system]?': type('string'),
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(ControllersSystemInlineItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportSystemsInventoryIdAdvisories = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/systems/{inventory_id}/advisories',
    summary: 'Export applicable advisories for all my systems',
    description: 'Export applicable advisories for all my systems',
  })
  .input(
    type({
      inventory_id: type('string'),
      'search?': type('string'),
      'filter[id]?': type('string'),
      'filter[description]?': type('string'),
      'filter[public_date]?': type('string'),
      'filter[synopsis]?': type('string'),
      'filter[advisory_type]?': type('string'),
      'filter[severity]?': type('string'),
    }),
  )
  .output(type(ControllersSystemAdvisoriesDBLookupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1ExportSystemsInventoryIdPackages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/export/systems/{inventory_id}/packages',
    summary: 'Show me details about a system packages by given inventory id',
    description: 'Show me details about a system packages by given inventory id',
  })
  .input(
    type({
      inventory_id: type('string'),
      'search?': type('string'),
      'filter[name]?': type('string'),
      'filter[description]?': type('string'),
      'filter[evra]?': type('string'),
      'filter[summary]?': type('string'),
      'filter[updatable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(ControllersSystemPackageInlineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1Packages = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/packages/',
    summary: 'Show me all installed packages across my systems',
    description: 'Show me all installed packages across my systems',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type("'id' | 'name' | 'systems_installed' | 'systems_updatable'"),
      'search?': type('string'),
      'filter[name]?': type('string'),
      'filter[systems_installed]?': type('string'),
      'filter[systems_updatable]?': type('string'),
      'filter[summary]?': type('string'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[system_profile][sap_system]?': type('string'),
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ package_name: type('string') }))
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
    type({
      package_name: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[system_profile][sap_system]?': type('string'),
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      package_name: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type(
        "'id' | 'display_name' | 'last_evaluation' | 'last_upload' | 'rhsa_count' | 'rhba_count' | 'rhea_count' | 'other_count' | 'stale' | 'packages_installed' | 'packages_updatable'",
      ),
      'search?': type('string'),
      'filter[insights_id]?': type('string'),
      'filter[id]?': type('string'),
      'filter[display_name]?': type('string'),
      'filter[last_evaluation]?': type('string'),
      'filter[last_upload]?': type('string'),
      'filter[rhsa_count]?': type('string'),
      'filter[rhba_count]?': type('string'),
      'filter[rhea_count]?': type('string'),
      'filter[other_count]?': type('string'),
      'filter[stale]?': type('string'),
      'filter[packages_installed]?': type('string'),
      'filter[packages_updatable]?': type('string'),
      'filter[stale_timestamp]?': type('string'),
      'filter[stale_warning_timestamp]?': type('string'),
      'filter[culled_timestamp]?': type('string'),
      'filter[created]?': type('string'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[system_profile][sap_system]?': type('string'),
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ inventory_id: type('string') }))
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
  .input(type({ inventory_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatchV1SystemsInventoryIdAdvisories = os
  .route({
    method: 'GET',
    path: '/api/patch/v1/systems/{inventory_id}/advisories',
    summary: 'Show me advisories for a system by given inventory id',
    description: 'Show me advisories for a system by given inventory id',
  })
  .input(
    type({
      inventory_id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type("'id' | 'name' | 'type' | 'synopsis' | 'public_date'"),
      'search?': type('string'),
      'filter[id]?': type('string'),
      'filter[description]?': type('string'),
      'filter[public_date]?': type('string'),
      'filter[synopsis]?': type('string'),
      'filter[advisory_type]?': type('string'),
      'filter[severity]?': type('string'),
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
    type({
      inventory_id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'filter[name]?': type('string'),
      'filter[description]?': type('string'),
      'filter[evra]?': type('string'),
      'filter[summary]?': type('string'),
      'filter[updatable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
