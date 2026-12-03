import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApiPatchV1Advisories: oc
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
    .output(ControllersAdvisoriesResponseSchema),
  getApiPatchV1AdvisoriesAdvisoryId: oc
    .route({
      method: 'GET',
      path: '/api/patch/v1/advisories/{advisory_id}',
      summary: 'Show me details an advisory by given advisory name',
      description: 'Show me details an advisory by given advisory name',
    })
    .input(v.object({ advisory_id: v.string() }))
    .output(ControllersAdvisoryDetailResponseSchema),
  getApiPatchV1AdvisoriesAdvisoryIdSystems: oc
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
    .output(ControllersAdvisorySystemsResponseSchema),
  getApiPatchV1ExportAdvisories: oc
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
    .output(v.array(ControllersAdvisoryInlineItemSchema)),
  getApiPatchV1ExportAdvisoriesAdvisoryIdSystems: oc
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
    .output(v.array(ControllersSystemInlineItemSchema)),
  getApiPatchV1ExportPackages: oc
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
    .output(v.array(ControllersPackageItemSchema)),
  getApiPatchV1ExportPackagesPackageNameSystems: oc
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
    .output(v.array(ControllersPackageSystemItemSchema)),
  getApiPatchV1ExportSystems: oc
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
    .output(v.array(ControllersSystemInlineItemSchema)),
  getApiPatchV1ExportSystemsInventoryIdAdvisories: oc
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
    .output(v.array(ControllersSystemAdvisoriesDBLookupSchema)),
  getApiPatchV1ExportSystemsInventoryIdPackages: oc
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
    .output(v.array(ControllersSystemPackageInlineSchema)),
  getApiPatchV1Packages: oc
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
    .output(ControllersPackagesResponseSchema),
  getApiPatchV1PackagesPackageName: oc
    .route({
      method: 'GET',
      path: '/api/patch/v1/packages/{package_name}',
      summary: 'Show me metadata of selected package',
      description: 'Show me metadata of selected package',
    })
    .input(v.object({ package_name: v.string() }))
    .output(ControllersPackageDetailResponseSchema),
  getApiPatchV1PackagesPackageNameSystems: oc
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
    .output(ControllersPackageSystemsResponseSchema),
  getApiPatchV1PackagesPackageNameVersions: oc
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
    .output(ControllersPackageVersionsResponseSchema),
  getApiPatchV1Systems: oc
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
    .output(ControllersSystemsResponseSchema),
  getApiPatchV1SystemsInventoryId: oc
    .route({
      method: 'GET',
      path: '/api/patch/v1/systems/{inventory_id}',
      summary: 'Show me details about a system by given inventory id',
      description: 'Show me details about a system by given inventory id',
    })
    .input(v.object({ inventory_id: v.string() }))
    .output(ControllersSystemDetailResponseSchema),
  deleteApiPatchV1SystemsInventoryId: oc
    .route({
      method: 'DELETE',
      path: '/api/patch/v1/systems/{inventory_id}',
      summary: 'Delete system by inventory id',
      description: 'Delete system by inventory id',
      successDescription: 'Ok',
    })
    .input(v.object({ inventory_id: v.string() })),
  getApiPatchV1SystemsInventoryIdAdvisories: oc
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
    .output(ControllersSystemAdvisoriesResponseSchema),
  getApiPatchV1SystemsInventoryIdPackages: oc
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
    .output(ControllersSystemPackageResponseSchema),
  postApiPatchV1ViewsAdvisoriesSystems: oc
    .route({
      method: 'POST',
      path: '/api/patch/v1/views/advisories/systems',
      summary: 'View advisory-system pairs for selected systems and advisories',
      description: 'View advisory-system pairs for selected systems and advisories',
    })
    .input(ControllersSystemsAdvisoriesRequestSchema)
    .output(ControllersAdvisoriesSystemsResponseSchema),
  postApiPatchV1ViewsSystemsAdvisories: oc
    .route({
      method: 'POST',
      path: '/api/patch/v1/views/systems/advisories',
      summary: 'View system-advisory pairs for selected systems and advisories',
      description: 'View system-advisory pairs for selected systems and advisories',
    })
    .input(ControllersSystemsAdvisoriesRequestSchema)
    .output(ControllersSystemsAdvisoriesResponseSchema),
}
