import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AgentKeySchema,
  ApiEndpointsSchema,
  ApiVersionSchema,
  ApiVersionsSchema,
  BrandingConfSchema,
  CategoriesTreeSchema,
  ChangeRequestSchema,
  CheckSchema,
  CveCheckSchema,
  CveDetailsSchema,
  DatasourceSchema,
  DirectiveNewSchema,
  DirectiveSchema,
  EditorTechniqueSchema,
  GroupCategorySchema,
  GroupNewSchema,
  GroupSchema,
  MethodsSchema,
  NodeAddSchema,
  NodeFullSchema,
  NodeInheritedPropertiesSchema,
  ParameterSchema,
  RuleCategorySchema,
  RuleNewSchema,
  RuleSchema,
  RuleTargetsSchema,
  RuleWithCategorySchema,
  SecretsSchema,
  TechniquesResourcesSchema,
  TechniquesRevisionsSchema,
  TechniquesSchema,
  TechniquesVersionsSchema,
  UsersSchema,
  ValidatedUserSchema,
} from './components'

export const contract = {
  getApiChangeRequests: oc
    .route({
      method: 'GET',
      path: '/api/changeRequests',
      tags: ['🧩 Change requests'],
      summary: 'List all change requests',
      description: 'List all change requests',
      successDescription: 'Change requests information',
    })
    .output(
      type({
        action: type("'listChangeRequests'").describe('The id of the action'),
        data: type({ rules: type(ChangeRequestSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getArchivesExport: oc
    .route({
      method: 'GET',
      path: '/archives/export',
      tags: ['Archives'],
      summary: 'Get a ZIP archive of the requested items and their dependencies',
      description:
        'Get a ZIP archive or rules, directives, techniques and groups with optionally their dependencies',
      successDescription: 'A zip archive with the queried content.',
    })
    .input(
      type({
        'rules?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ),
        'directives?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ),
        'techniques?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ),
        'groups?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ),
        'include?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'all (default)' | 'none' | 'directives' | 'techniques' | 'groups'").array(),
          ),
        ),
      }),
    ),
  postArchivesImport: oc
    .route({
      method: 'POST',
      path: '/archives/import',
      tags: ['Archives'],
      summary: 'Import a ZIP archive of policies into Rudder',
      description:
        'Import a ZIP archive of techniques, directives, groups and rules in a saved in a normalized format into Rudder',
      successDescription: 'Archive imported',
    })
    .output(
      type({
        action: type("'import'").describe('The id of the action'),
        data: type({ 'archiveImported?': 'boolean' }).describe(
          'Details about archive import process',
        ),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getBranding: oc
    .route({
      method: 'GET',
      path: '/branding',
      tags: ['🧩 Branding'],
      summary: 'Get branding configuration',
      description: 'Get all web interface customization parameters',
      successDescription: 'Branding configuration',
    })
    .output(
      type({
        action: type("'getBrandingConf'").describe('The id of the action'),
        data: type({ branding: BrandingConfSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postBranding: oc
    .route({
      method: 'POST',
      path: '/branding',
      tags: ['🧩 Branding'],
      summary: 'Update web interface customization',
      description: 'change color, logo, label etc.',
      successDescription: 'Updated',
    })
    .input(BrandingConfSchema)
    .output(
      type({
        action: type("'updateBRandingConf'").describe('The id of the action'),
        data: type({ branding: BrandingConfSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postBrandingReload: oc
    .route({
      method: 'POST',
      path: '/branding/reload',
      tags: ['🧩 Branding'],
      summary: 'Reload branding file',
      description: 'Reload the configuration from file',
      successDescription: 'Branding configuration',
    })
    .output(
      type({
        action: type("'getBrandingConf'").describe('The id of the action'),
        data: type({ branding: BrandingConfSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getChangeRequestsChangeRequestId: oc
    .route({
      method: 'GET',
      path: '/changeRequests/{changeRequestId}',
      tags: ['🧩 Change requests'],
      summary: 'Get a change request details',
      description: 'Get a change request details',
      successDescription: 'Change requests information',
    })
    .input(
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
      }),
    )
    .output(
      type({
        action: type("'changeRequestDetails'").describe('The id of the action'),
        data: type({ rules: type(ChangeRequestSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postChangeRequestsChangeRequestId: oc
    .route({
      method: 'POST',
      path: '/changeRequests/{changeRequestId}',
      tags: ['🧩 Change requests'],
      summary: 'Update a request details',
      description: 'Update a change request',
      successDescription: 'Change requests information',
    })
    .input(
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
        'description?': type('string').describe('Change request description'),
        'name?': type('string').describe('Change request name'),
      }),
    )
    .output(
      type({
        action: type("'updateChangeRequest'").describe('The id of the action'),
        data: type({ rules: type(ChangeRequestSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteChangeRequestsChangeRequestId: oc
    .route({
      method: 'DELETE',
      path: '/changeRequests/{changeRequestId}',
      tags: ['🧩 Change requests'],
      summary: 'Decline a request details',
      description: 'Refuse a change request',
      successDescription: 'Change requests information',
    })
    .input(
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
      }),
    )
    .output(
      type({
        action: type("'declineChangeRequest'").describe('The id of the action'),
        data: type({ rules: type(ChangeRequestSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postChangeRequestsChangeRequestIdAccept: oc
    .route({
      method: 'POST',
      path: '/changeRequests/{changeRequestId}/accept',
      tags: ['🧩 Change requests'],
      summary: 'Accept a request details',
      description: 'Accept a change request',
      successDescription: 'Change requests information',
    })
    .input(
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
        'status?': type("'pending deployment' | 'deployed'").describe(
          'New status of the change request',
        ),
      }),
    )
    .output(
      type({
        action: type("'acceptChangeRequest'").describe('The id of the action'),
        data: type({ rules: type(ChangeRequestSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getCompliance: oc
    .route({
      method: 'GET',
      path: '/compliance',
      tags: ['Compliance'],
      summary: 'Global compliance',
      description: 'Get current global compliance of a Rudder server',
      successDescription: 'Success',
    })
    .input(
      type({
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        action: type("'getGlobalCompliance'").describe('The id of the action'),
        data: type({
          globalCompliance: type({
            compliance: type('number').describe(
              'Global compliance level (`-1` when no policies are defined)',
            ),
            'complianceDetails?': type({
              'error?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'noReport?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successAlreadyOK?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successNotApplicable?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successRepaired?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedMissingComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedUnknownComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }),
          }),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getComplianceNodes: oc
    .route({
      method: 'GET',
      path: '/compliance/nodes',
      tags: ['Compliance'],
      summary: 'Compliance details for all nodes',
      description: 'Get current compliance of all the nodes of a Rudder server',
      successDescription: 'Success',
    })
    .input(
      type({
        'level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        action: type("'getNodesCompliance'").describe('The id of the action'),
        data: type({
          nodes: type(
            type({
              compliance: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Rule compliance level'),
              complianceDetails: type({
                'error?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'noReport?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successAlreadyOK?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successNotApplicable?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successRepaired?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedMissingComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedUnknownComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
              id: type('string.uuid').describe('id of the node'),
              mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
            }),
          ).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getComplianceNodesNodeId: oc
    .route({
      method: 'GET',
      path: '/compliance/nodes/{nodeId}',
      tags: ['Compliance'],
      summary: 'Compliance details by node',
      description: 'Get current compliance of a node of a Rudder server',
      successDescription: 'Success',
    })
    .input(
      type({
        nodeId: type('string'),
        'level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        action: type("'getNodeCompliance'").describe('The id of the action'),
        data: type({
          nodes: type(
            type({
              compliance: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Rule compliance level'),
              complianceDetails: type({
                'error?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'noReport?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successAlreadyOK?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successNotApplicable?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successRepaired?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedMissingComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedUnknownComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
              id: type('string.uuid').describe('id of the node'),
              mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
            }),
          ).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getComplianceRules: oc
    .route({
      method: 'GET',
      path: '/compliance/rules',
      tags: ['Compliance'],
      summary: 'Compliance details for all rules',
      description: 'Get current compliance of all the rules of a Rudder server',
      successDescription: 'Success',
    })
    .input(
      type({
        'level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        action: type("'getRulesCompliance'").describe('The id of the action'),
        data: type({
          rules: type(
            type({
              compliance: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Rule compliance level'),
              complianceDetails: type({
                'error?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'noReport?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successAlreadyOK?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successNotApplicable?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successRepaired?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedMissingComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedUnknownComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
              id: type('string.uuid').describe('id of the rule'),
              mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
            }),
          ).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getComplianceRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/compliance/rules/{ruleId}',
      tags: ['Compliance'],
      summary: 'Compliance details by rule',
      description: 'Get current compliance of a rule of a Rudder server',
      successDescription: 'Success',
    })
    .input(
      type({
        ruleId: type('string.uuid'),
        'level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'precision?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        action: type("'getRuleCompliance'").describe('The id of the action'),
        data: type({
          rules: type(
            type({
              compliance: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Rule compliance level'),
              complianceDetails: type({
                'error?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'noReport?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successAlreadyOK?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successNotApplicable?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successRepaired?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedMissingComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedUnknownComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
              id: type('string.uuid').describe('id of the rule'),
              mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
            }),
          ).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getCve: oc
    .route({
      method: 'GET',
      path: '/cve',
      tags: ['🧩 CVE'],
      summary: 'Get all CVE details',
      description: 'Get all CVE details',
      successDescription: 'CVE check result',
    })
    .output(
      type({
        action: type("'getAllCve'").describe('The id of the action'),
        data: type({ CVEs: type(CveDetailsSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postCveCheck: oc
    .route({
      method: 'POST',
      path: '/cve/check',
      tags: ['🧩 CVE'],
      summary: 'Trigger a CVE check',
      description: 'Trigger a CVE check',
      successDescription: 'CVE check result',
    })
    .output(
      type({
        action: type("'checkCVE'").describe('The id of the action'),
        data: type({ cveChecks: type(CveCheckSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getCveCheckConfig: oc
    .route({
      method: 'GET',
      path: '/cve/check/config',
      tags: ['🧩 CVE'],
      summary: 'Get CVE check config',
      description: 'Get CVE check config',
      successDescription: 'CVE check config',
    })
    .output(
      type({
        action: type("'getCVECheckConfiguration'").describe('The id of the action'),
        data: type({
          'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
          'url?': type('string').describe('Url used to check CVE'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postCveCheckConfig: oc
    .route({
      method: 'POST',
      path: '/cve/check/config',
      tags: ['🧩 CVE'],
      summary: 'Update cve check config',
      description: 'Update cve check config',
      successDescription: 'new CVE check config',
    })
    .input(
      type({
        'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
        'url?': type('string').describe('Url used to check CVE'),
      }).describe('CVE check config'),
    )
    .output(
      type({
        action: type("'updateCVECheckConfiguration'").describe('The id of the action'),
        data: type({
          'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
          'url?': type('string').describe('Url used to check CVE'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getCveCheckLast: oc
    .route({
      method: 'GET',
      path: '/cve/check/last',
      tags: ['🧩 CVE'],
      summary: 'Get last CVE check result',
      description: 'Get last CVE check result',
      successDescription: 'Last CVE check',
    })
    .output(
      type({
        action: type("'getLastCVECheck'").describe('The id of the action'),
        data: type({ CVEChecks: type(CveCheckSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postCveList: oc
    .route({
      method: 'POST',
      path: '/cve/list',
      tags: ['🧩 CVE'],
      summary: 'Get a list of CVE details',
      description: 'Get CVE details, from a list passed as parameter',
      successDescription: 'CVE list',
    })
    .input(type({ 'cveIds?': type(type('string').describe('CVE id')).array() }).describe('cveList'))
    .output(
      type({
        action: type("'getCVEList'").describe('The id of the action'),
        data: type({ CVEs: type(CveDetailsSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postCveUpdate: oc
    .route({
      method: 'POST',
      path: '/cve/update/',
      tags: ['🧩 CVE'],
      summary: 'Update CVE database from remote source',
      description: 'Update CVE database from remote source',
      successDescription: 'updated CVE count',
    })
    .input(
      type({
        'url?': type('string').describe(
          'Url used to update CVE, will default to one set in config',
        ),
        'years?': type(type('string').describe('Year of the CVE archive to download')).array(),
      }).describe('CVE update config'),
    )
    .output(
      type({
        action: type("'updateCVE'").describe('The id of the action'),
        data: type({ CVEs: 'number.integer' }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postCveUpdateFs: oc
    .route({
      method: 'POST',
      path: '/cve/update/fs',
      tags: ['🧩 CVE'],
      summary: 'Update CVE database from file system',
      description: 'Update CVE database from file system',
      successDescription: 'updated CVE count',
    })
    .output(
      type({
        action: type("'readCVEfromFS'").describe('The id of the action'),
        data: type({ CVEs: 'number.integer' }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getDatasources: oc
    .route({
      method: 'GET',
      path: '/datasources',
      tags: ['🧩 Data sources'],
      summary: 'List all data sources',
      description: 'Get the configuration of all present data sources',
      successDescription: 'Data sources information',
    })
    .output(
      type({
        action: type("'getAllDataSources'").describe('The id of the action'),
        data: type({ datasources: type(DatasourceSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  putDatasources: oc
    .route({
      method: 'PUT',
      path: '/datasources',
      tags: ['🧩 Data sources'],
      summary: 'Create a data source',
      description: 'Create a new data source',
    })
    .input(DatasourceSchema)
    .output(
      type({
        action: type("'createDataSource'").describe('The id of the action'),
        data: type({ datasources: type(DatasourceSchema).array() }).describe(
          'Information about the data sources',
        ),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postDatasourcesReload: oc
    .route({
      method: 'POST',
      path: '/datasources/reload',
      tags: ['🧩 Data sources'],
      summary: 'Update properties from data sources',
      description: 'Update properties from all data source on all nodes. The call is asynchronous.',
      successDescription: 'Data source reloaded',
    })
    .output(
      type({
        action: type("'ReloadAllDatasourcesAllNodes'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postDatasourcesReloadDatasourceId: oc
    .route({
      method: 'POST',
      path: '/datasources/reload/{datasourceId}',
      tags: ['🧩 Data sources'],
      summary: 'Update properties from data sources',
      description: 'Update properties from all data source on all nodes. The call is asynchronous.',
      successDescription: 'Data source reloaded',
    })
    .input(type({ datasourceId: type('string') }))
    .output(
      type({
        action: type("'ReloadOneDatasourceAllNodes'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getDatasourcesDatasourceId: oc
    .route({
      method: 'GET',
      path: '/datasources/{datasourceId}',
      tags: ['🧩 Data sources'],
      summary: 'Get data source configuration',
      description: 'Get the configuration of a data source',
      successDescription: 'Data source information',
    })
    .input(type({ datasourceId: type('string') }))
    .output(
      type({
        action: type("'getDataSource'").describe('The id of the action'),
        data: type({ datasources: type(DatasourceSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postDatasourcesDatasourceId: oc
    .route({
      method: 'POST',
      path: '/datasources/{datasourceId}',
      tags: ['🧩 Data sources'],
      summary: 'Update a data source configuration',
      description: 'Update the configuration of a data source',
      successDescription: 'Data source information',
    })
    .input(
      type({
        datasourceId: type('string'),
        'description?': type('string').describe(
          'Description of the goal of the data source to create.',
        ),
        'enabled?': type('boolean').describe('Enable or disable data source.'),
        'id?': type('string').describe('Unique identifier of the data source to create.'),
        'name?': type('string').describe('The human readable name of the data source to create.'),
        'runParameters?': type({
          'onGeneration?': type('boolean').describe(
            'Trigger a fetch at the beginning of a policy generation',
          ),
          'onNewNode?': type('boolean').describe(
            'Trigger a fetch when a new node is accepted, for that node',
          ),
          'schedule?': type({
            'type?': type("'scheduled' | 'notscheduled'").describe(
              '`scheduled` enables periodic update, `notscheduled` disables them',
            ),
          }).describe('Configure if data source should be fetch periodically'),
        }).describe(
          'Parameters to configure when the data source is fetched to update node properties.',
        ),
        'type?': type({
          'name?': type("'HTTP'").describe('Data source type name'),
          'parameters?': type({
            'checkSsl?': type('boolean').describe(
              'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
            ),
            'headers?': type(
              type({
                'name?': type('string').describe('Name of the header'),
                'value?': type('string').describe('Value of the header'),
              }),
            )
              .array()
              .describe('Represent HTTP headers for the query. Rudder expansion available.'),
            'path?': type('string').describe(
              'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
            ),
            'requestMethod?': type("'GET' | 'POST'").describe(
              'HTTP method to use to contact the URL.',
            ),
            'requestMode?': type({
              'name?': type("'byNode'").describe('Node by node strategy'),
            }).describe('Configure the strategy used to query the HTTP data source.'),
            'requestTimeout?': type('number.integer').describe(
              'Timeout in seconds for each HTTP request',
            ),
            'url?': type('string').describe('URL to contact. Rudder expansion available.'),
          }).describe(
            'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
          ),
        }).describe('Define and configure data source type.'),
        'updateTimeout?': type('number.integer').describe(
          'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
        ),
      }),
    )
    .output(
      type({
        action: type("'updateDataSource'").describe('The id of the action'),
        data: type({ datasources: type(DatasourceSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteDatasourcesDatasourceId: oc
    .route({
      method: 'DELETE',
      path: '/datasources/{datasourceId}',
      tags: ['🧩 Data sources'],
      summary: 'Delete a data source',
      description: 'Delete a data source configuration',
      successDescription: 'Data source information',
    })
    .input(type({ datasourceId: type('string') }))
    .output(
      type({
        action: type("'deleteDataSource'").describe('The id of the action'),
        data: type({ datasources: type(DatasourceSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getDirectives: oc
    .route({
      method: 'GET',
      path: '/directives',
      tags: ['Directives'],
      summary: 'List all directives',
      description: 'List all directives',
      successDescription: 'Directives information',
    })
    .output(
      type({
        action: type("'listDirectives'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  putDirectives: oc
    .route({
      method: 'PUT',
      path: '/directives',
      tags: ['Directives'],
      summary: 'Create a directive',
      description:
        'Create a new directive from provided parameters. You can specify a source directive to clone it.',
      successDescription: 'Directives information',
    })
    .input(DirectiveNewSchema)
    .output(
      type({
        action: type("'createDirective'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getDirectivesDirectiveId: oc
    .route({
      method: 'GET',
      path: '/directives/{directiveId}',
      tags: ['Directives'],
      summary: 'Get directive details',
      description: 'Get all information about a given directive',
      successDescription: 'Directives information',
    })
    .input(type({ directiveId: type('string.uuid') }))
    .output(
      type({
        action: type("'directiveDetails'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postDirectivesDirectiveId: oc
    .route({
      method: 'POST',
      path: '/directives/{directiveId}',
      tags: ['Directives'],
      summary: 'Update a directive details',
      description: 'Update directive information',
      successDescription: 'Directives information',
    })
    .input(
      type({
        directiveId: type('string.uuid'),
        'displayName?': type('string').describe('Human readable name of the directive'),
        'enabled?': type('boolean').describe('Is the directive enabled'),
        'id?': type('string.uuid').describe('Directive id'),
        'longDescription?': type('string').describe(
          'Description of the technique (rendered as markdown)',
        ),
        'parameters?': type({}).describe('Directive parameters (depends on the source technique)'),
        'policyMode?': type("'enforce' | 'audit'").describe('Policy mode of the directive'),
        'priority?': type('number.integer >= 0 & number.integer <= 10').describe(
          'Directive priority. `0` has highest priority.',
        ),
        'shortDescription?': type('string').describe('One line directive description'),
        'system?': type('boolean').describe('If true it is an internal Rudder directive'),
        'tags?': type(
          type({ 'name?': type('string').describe('Value of the `name` key') }),
        ).array(),
        'techniqueName?': type('string').describe('Directive id'),
        'techniqueVersion?': type('string').describe('Directive id'),
      }),
    )
    .output(
      type({
        action: type("'updateDirective'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteDirectivesDirectiveId: oc
    .route({
      method: 'DELETE',
      path: '/directives/{directiveId}',
      tags: ['Directives'],
      summary: 'Delete a directive',
      description: 'Delete a directive',
      successDescription: 'Directives information',
    })
    .input(type({ directiveId: type('string.uuid') }))
    .output(
      type({
        action: type("'deleteDirective'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postDirectivesDirectiveIdCheck: oc
    .route({
      method: 'POST',
      path: '/directives/{directiveId}/check',
      tags: ['Directives'],
      summary: 'Check that update on a directive is valid',
      description: 'Check that update on a directive is valid',
      successDescription: 'Directives information',
    })
    .input(
      type({
        directiveId: type('string.uuid'),
        'displayName?': type('string').describe('Human readable name of the directive'),
        'enabled?': type('boolean').describe('Is the directive enabled'),
        'id?': type('string.uuid').describe('Directive id'),
        'longDescription?': type('string').describe(
          'Description of the technique (rendered as markdown)',
        ),
        'parameters?': type({}).describe('Directive parameters (depends on the source technique)'),
        'policyMode?': type("'enforce' | 'audit'").describe('Policy mode of the directive'),
        'priority?': type('number.integer >= 0 & number.integer <= 10').describe(
          'Directive priority. `0` has highest priority.',
        ),
        'shortDescription?': type('string').describe('One line directive description'),
        'system?': type('boolean').describe('If true it is an internal Rudder directive'),
        'tags?': type(
          type({ 'name?': type('string').describe('Value of the `name` key') }),
        ).array(),
        'techniqueName?': type('string').describe('Directive id'),
        'techniqueVersion?': type('string').describe('Directive id'),
      }),
    )
    .output(
      type({
        action: type("'checkDirective'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['Groups'],
      summary: 'List all groups',
      description: 'List all groups',
      successDescription: 'Groups information',
    })
    .output(
      type({
        action: type("'listGroups'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  putGroups: oc
    .route({
      method: 'PUT',
      path: '/groups',
      tags: ['Groups'],
      summary: 'Create a group',
      description: 'Create a new group based in provided parameters',
      successDescription: 'Group information',
    })
    .input(GroupNewSchema)
    .output(
      type({
        action: type("'createGroup'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  putGroupsCategories: oc
    .route({
      method: 'PUT',
      path: '/groups/categories',
      tags: ['Groups'],
      summary: 'Create a group category',
      description: 'Create a new group category',
      successDescription: 'Groups category information',
    })
    .input(GroupCategorySchema)
    .output(
      type({
        action: type("'CreateGroupCategory'").describe('The id of the action'),
        data: type({ groupCategories: type(GroupCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getGroupsCategoriesGroupCategoryId: oc
    .route({
      method: 'GET',
      path: '/groups/categories/{groupCategoryId}',
      tags: ['Groups'],
      summary: 'Get group category details',
      description: 'Get detailed information about a group category',
      successDescription: 'Groups category information',
    })
    .input(type({ groupCategoryId: type('string.uuid').describe('Group category id') }))
    .output(
      type({
        action: type("'GetGroupCategoryDetails'").describe('The id of the action'),
        data: type({ groupCategories: type(GroupCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postGroupsCategoriesGroupCategoryId: oc
    .route({
      method: 'POST',
      path: '/groups/categories/{groupCategoryId}',
      tags: ['Groups'],
      summary: 'Update group category details',
      description: 'Update detailed information about a group category',
      successDescription: 'Groups category information',
    })
    .input(
      type({
        groupCategoryId: type('string.uuid').describe('Group category id'),
        'description?': type('string').describe('Group category description'),
        name: type('string').describe('Name of the group category'),
        parent: type('string.uuid').describe('The parent category of the groups'),
      }),
    )
    .output(
      type({
        action: type("'UpdateGroupCategory'").describe('The id of the action'),
        data: type({ groupCategories: type(GroupCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteGroupsCategoriesGroupCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/groups/categories/{groupCategoryId}',
      tags: ['Groups'],
      summary: 'Delete group category',
      description:
        'Delete a group category. It must have no child groups and no children categories.',
      successDescription: 'Groups category information',
    })
    .input(type({ groupCategoryId: type('string.uuid').describe('Group category id') }))
    .output(
      type({
        action: type("'DeleteGroupCategory'").describe('The id of the action'),
        data: type({ groupCategories: type(GroupCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getGroupsTree: oc
    .route({
      method: 'GET',
      path: '/groups/tree',
      tags: ['Groups'],
      summary: 'Get groups tree',
      description: 'Get all available groups and their categories in a tree',
      successDescription: 'Groups information',
    })
    .output(
      type({
        action: type("'GetGroupTree'").describe('The id of the action'),
        data: type({ groupCategories: type({}).describe('Group tree') }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/groups/{groupId}',
      tags: ['Groups'],
      summary: 'Get group details',
      description: 'Get detailed information about a group',
      successDescription: 'Groups information',
    })
    .input(type({ groupId: type('string.uuid') }))
    .output(
      type({
        action: type("'groupDetails'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postGroupsGroupId: oc
    .route({
      method: 'POST',
      path: '/groups/{groupId}',
      tags: ['Groups'],
      summary: 'Update group details',
      description: 'Update detailed information about a group',
      successDescription: 'Groups information',
    })
    .input(
      type({
        groupId: type('string.uuid'),
        'category?': type('string.uuid').describe("Id of the new group's category"),
        'description?': type('string').describe('Group description'),
        'displayName?': type('string').describe('Name of the group'),
        'dynamic?': type('boolean').describe(
          'Should the group be dynamically refreshed (if not, it is a static group)',
        ),
        'enabled?': type('boolean').describe('Enable or disable the group'),
        'query?': type({
          'composition?': type("'and' | 'or'").describe(
            'Boolean operator to use between each  `where` criteria.',
          ),
          'select?': type('string').describe(
            'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
          ),
          'where?': type(
            type({
              'attribute?': type('string').describe('Attribute to compare'),
              'comparator?': type('string').describe('Comparator to use'),
              'objectType?': type('string').describe('Type of the object'),
              'value?': type('string').describe('Value to compare against'),
            }),
          )
            .array()
            .describe('List of criteria'),
        }).describe('The criteria defining the group. If not provided, the group will be empty.'),
      }),
    )
    .output(
      type({
        action: type("'updateGroup'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{groupId}',
      tags: ['Groups'],
      summary: 'Delete a group',
      description: 'Update detailed information about a group',
      successDescription: 'Groups information',
    })
    .input(type({ groupId: type('string.uuid') }))
    .output(
      type({
        action: type("'deleteGroup'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postGroupsGroupIdReload: oc
    .route({
      method: 'POST',
      path: '/groups/{groupId}/reload',
      tags: ['Groups'],
      summary: 'Reload a group',
      description: 'Recompute the content of a group',
      successDescription: 'Groups information',
    })
    .input(type({ groupId: type('string.uuid') }))
    .output(
      type({
        action: type("'reloadGroup'").describe('The id of the action'),
        data: type({ groups: type(GroupSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getInfo: oc
    .route({
      method: 'GET',
      path: '/info',
      tags: ['API Info'],
      summary: 'List all endoints',
      description: 'List all endpoints and their version',
      successDescription: 'API endpoints',
    })
    .output(
      type({
        action: type("'apiGeneralInformations'").describe('The id of the action'),
        data: type({
          availableVersions: type(ApiVersionsSchema).array(),
          documentation: type('string').describe('Link to Rudder API description'),
          endpoints: type(ApiEndpointsSchema).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getInfoDetailsEndpointName: oc
    .route({
      method: 'GET',
      path: '/info/details/{endpointName}',
      tags: ['API Info'],
      summary: 'Get information about one API endpoint',
      description: 'Get the description and the list of supported version for one API endpoint',
      successDescription: 'API Endpoint information',
    })
    .input(type({ endpointName: type('string') }))
    .output(
      type({
        action: type("'apiInformations'").describe('The id of the action'),
        data: type({
          documentation: type('string').describe('Link to Rudder API description'),
          endpointName: type('string').describe(
            'The endpoint name as key and the endpoint description as value',
          ),
          endpoints: type(
            type({ 'httpVerb?': 'unknown', 'version?': ApiVersionSchema }).describe(
              'Supported path and version for that endpoint',
            ),
          ).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getInfoSectionId: oc
    .route({
      method: 'GET',
      path: '/info/{sectionId}',
      tags: ['API Info'],
      summary: 'Get information on endpoint in a section',
      description: 'Get all endpoints in the given section with their supported version.',
      successDescription: 'Endpoint information',
    })
    .input(type({ sectionId: type('string') }))
    .output(
      type({
        action: type("'apiSubInformations'").describe('The id of the action'),
        data: type({
          availableVersions: type(ApiVersionsSchema).array(),
          documentation: type('string').describe('Link to Rudder API description'),
          endpoints: type(ApiEndpointsSchema).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getInventoriesInfo: oc
    .route({
      method: 'GET',
      path: '/inventories/info',
      tags: ['Inventories'],
      summary: 'Get information about inventory processing queue',
      description: 'Provide information about the current state of the inventory processor',
      successDescription: 'Inventories information',
    })
    .output(
      type({
        action: type("'queueInformation'").describe('The id of the action'),
        data: type({
          queueMaxSize: 'number.integer',
          queueSaturated: type('boolean').describe('Is the inventory queue full'),
        }).describe('Information about the service'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postInventoriesUpload: oc
    .route({
      method: 'POST',
      path: '/inventories/upload',
      tags: ['Inventories'],
      summary: 'Upload an inventory for processing',
      description: 'Upload an inventory to the web application',
      successDescription: 'Inventory uploaded',
    })
    .output(
      type({
        action: type("'uploadInventory'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postInventoriesWatcherRestart: oc
    .route({
      method: 'POST',
      path: '/inventories/watcher/restart',
      tags: ['Inventories'],
      summary: 'Restart inventory watcher',
      description: 'Restart the inventory watcher if necessary',
      successDescription: 'Started',
    })
    .output(
      type({
        action: type("'fileWatcherRestart'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postInventoriesWatcherStart: oc
    .route({
      method: 'POST',
      path: '/inventories/watcher/start',
      tags: ['Inventories'],
      summary: 'Start inventory watcher',
      description: 'Start the inventory watcher if necessary',
      successDescription: 'Started',
    })
    .output(
      type({
        action: type("'fileWatcherStart'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postInventoriesWatcherStop: oc
    .route({
      method: 'POST',
      path: '/inventories/watcher/stop',
      tags: ['Inventories'],
      summary: 'Stop inventory watcher',
      description: 'Stop the inventory watcher if necessary',
      successDescription: 'Stopped',
    })
    .output(
      type({
        action: type("'fileWatcherStop'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getMethods: oc
    .route({
      method: 'GET',
      path: '/methods',
      tags: ['Techniques'],
      summary: 'List methods',
      description: 'Get all generic methods metadata',
      successDescription: 'Methods information',
    })
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ methods: MethodsSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postMethodsReload: oc
    .route({
      method: 'POST',
      path: '/methods/reload',
      tags: ['Techniques'],
      summary: 'Reload methods',
      description: 'Reload methods metadata from file system',
      successDescription: 'Methods information',
    })
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ methods: MethodsSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getNodes: oc
    .route({
      method: 'GET',
      path: '/nodes',
      tags: ['Nodes'],
      summary: 'List managed nodes',
      description: 'Get information about the nodes managed by the target server',
      successDescription: 'Nodes',
    })
    .input(
      type({
        'include?': type('string'),
        'query?': type({
          'composition?': type("'and' | 'or'").describe(
            'Boolean operator to use between each  `where` criteria.',
          ),
          'select?': type('string').describe(
            'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
          ),
          'where?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'attribute?': type('string').describe('Attribute to compare'),
                  'comparator?': type('string').describe('Comparator to use'),
                  'objectType?': type('string').describe('Type of the object'),
                  'value?': type('string').describe('Value to compare against'),
                }),
              ).array(),
            )
            .describe('List of criteria'),
        }),
        'where?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'attribute?': type('string').describe('Attribute to compare'),
                'comparator?': type('string').describe('Comparator to use'),
                'objectType?': type('string').describe('Type of the object'),
                'value?': type('string').describe('Value to compare against'),
              }),
            ).array(),
          )
          .describe('List of criteria'),
        'composition?': type("'and' | 'or'"),
        'select?': type('string'),
      }),
    )
    .output(
      type({
        action: type("'listAcceptedNodes'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the nodes'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  putNodes: oc
    .route({
      method: 'PUT',
      path: '/nodes',
      tags: ['Nodes'],
      summary: 'Create one or several new nodes',
      description: 'Use the provided array of node information to create new nodes',
      successDescription: 'Creation information',
    })
    .input(NodeAddSchema)
    .output(
      type({
        action: type("'createNode'").describe('The id of the action'),
        data: type({
          created: type(type('string').describe('created nodes ID')).array(),
          failed: type(type('string').describe('failed nodes ID')).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postNodesApplyPolicy: oc
    .route({
      method: 'POST',
      path: '/nodes/applyPolicy',
      tags: ['Nodes'],
      summary: 'Trigger an agent run on all nodes',
      description:
        'This API allows to trigger an agent run on all nodes. Response contains a json stating if agent could be started on each node, but not if the run went fine and do not display any output from it. You can see the result of the run in Rudder web interface or in the each agent logs.',
      successDescription: 'Result',
    })
    .output(
      type({
        action: type("'applyPolicyAllNodes'").describe('The id of the action'),
        data: type(
          type({
            'hostname?': type('string').describe('Node hostname'),
            'id?': type('string').describe('Rudder id of the node'),
            'result?': type('string').describe('Result or policy application trigger'),
          }),
        ).array(),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getNodesPending: oc
    .route({
      method: 'GET',
      path: '/nodes/pending',
      tags: ['Nodes'],
      summary: 'List pending nodes',
      description: 'Get information about the nodes pending acceptation',
      successDescription: 'Nodes',
    })
    .input(
      type({
        'include?': type('string'),
        'query?': type({
          'composition?': type("'and' | 'or'").describe(
            'Boolean operator to use between each  `where` criteria.',
          ),
          'select?': type('string').describe(
            'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
          ),
          'where?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'attribute?': type('string').describe('Attribute to compare'),
                  'comparator?': type('string').describe('Comparator to use'),
                  'objectType?': type('string').describe('Type of the object'),
                  'value?': type('string').describe('Value to compare against'),
                }),
              ).array(),
            )
            .describe('List of criteria'),
        }),
        'where?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'attribute?': type('string').describe('Attribute to compare'),
                'comparator?': type('string').describe('Comparator to use'),
                'objectType?': type('string').describe('Type of the object'),
                'value?': type('string').describe('Value to compare against'),
              }),
            ).array(),
          )
          .describe('List of criteria'),
        'composition?': type("'and' | 'or'"),
        'select?': type('string'),
      }),
    )
    .output(
      type({
        action: type("'listPendingNodes'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the nodes'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postNodesPendingNodeId: oc
    .route({
      method: 'POST',
      path: '/nodes/pending/{nodeId}',
      tags: ['Nodes'],
      summary: 'Update pending Node status',
      description: 'Accept or refuse a pending node',
      successDescription: 'Nodes',
    })
    .input(
      type({
        nodeId: type('string'),
        'status?': type("'accepted' | 'refused'").describe('New status of the pending node'),
      }),
    )
    .output(
      type({
        action: type("'changePendingNodeStatus'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getNodesStatus: oc
    .route({
      method: 'GET',
      path: '/nodes/status',
      tags: ['Nodes'],
      summary: 'Get nodes acceptation status',
      description:
        'Get acceptation status (pending, accepted, deleted, unknown) of a list of nodes',
      successDescription: 'nodes',
    })
    .input(type({ ids: type('string') }))
    .output(
      type({
        action: type("'getNodesStatus'").describe('The id of the action'),
        data: type({
          nodes: type(
            type({
              id: type('string').describe('Unique id of the node'),
              status: type("'pending' | 'accepted' | 'deleted' | 'unknown'").describe(
                'Status of the node',
              ),
            }),
          )
            .array()
            .describe('List of nodeId and associated status'),
        }).describe('List of nodeId and associated status'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getNodesNodeId: oc
    .route({
      method: 'GET',
      path: '/nodes/{nodeId}',
      tags: ['Nodes'],
      summary: 'Get information about a node',
      description: 'Get details about a given node',
      successDescription: 'Nodes',
    })
    .input(type({ nodeId: type('string'), 'include?': type('string') }))
    .output(
      type({
        action: type("'nodeDetails'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postNodesNodeId: oc
    .route({
      method: 'POST',
      path: '/nodes/{nodeId}',
      tags: ['Nodes'],
      summary: 'Update node settings and properties',
      description: 'Update node settings and properties',
      successDescription: 'Nodes',
    })
    .input(
      type({
        nodeId: type('string'),
        'agentKey?': AgentKeySchema,
        'policyMode?': type("'audit' | 'enforce' | 'default'").describe(
          'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
        ),
        'properties?': type(
          type({
            name: type('string').describe('Property name'),
            value: type('unknown').describe('Property value (can be a string or JSON object)'),
          }),
        ).array(),
        'state?': type(
          "'enabled' | 'ignored' | 'empty-policies' | 'initializing' | 'preparing-eol'",
        ).describe(
          'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
        ),
      }),
    )
    .output(
      type({
        action: type("'updateNode'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteNodesNodeId: oc
    .route({
      method: 'DELETE',
      path: '/nodes/{nodeId}',
      tags: ['Nodes'],
      summary: 'Delete a node',
      description: "Remove a node from the Rudder server. It won't be managed anymore.",
      successDescription: 'Nodes',
    })
    .input(type({ nodeId: type('string'), 'mode?': type("'move' | 'erase'") }))
    .output(
      type({
        action: type("'deleteNode'").describe('The id of the action'),
        data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postNodesNodeIdApplyPolicy: oc
    .route({
      method: 'POST',
      path: '/nodes/{nodeId}/applyPolicy',
      tags: ['Nodes'],
      summary: 'Trigger an agent run',
      description:
        'This API allows to trigger an agent run on the target node. Response is a stream of the actual agent run on the node.',
      successDescription: 'Agent output',
    })
    .input(type({ nodeId: type('string') })),
  postNodesNodeIdFetchData: oc
    .route({
      method: 'POST',
      path: '/nodes/{nodeId}/fetchData',
      tags: ['🧩 Data sources'],
      summary: 'Update properties for one node from all data sources',
      description:
        'Update properties from all data sources on one nodes. The call is asynchronous.',
      successDescription: 'Data sources reloaded',
    })
    .input(type({ nodeId: type('string') }))
    .output(
      type({
        action: type("'ReloadAllDatasourcesOneNode'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postNodesNodeIdFetchDataDatasourceId: oc
    .route({
      method: 'POST',
      path: '/nodes/{nodeId}/fetchData/{datasourceId}',
      tags: ['🧩 Data sources'],
      summary: 'Update properties for one node from a data source',
      description: 'Update properties from a data source on one nodes. The call is asynchronous.',
      successDescription: 'Data sources reloaded',
    })
    .input(type({ nodeId: type('string'), datasourceId: type('string') }))
    .output(
      type({
        action: type("'ReloadOneDatasourceOneNode'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getNodesNodeIdInheritedProperties: oc
    .route({
      method: 'GET',
      path: '/nodes/{nodeId}/inheritedProperties',
      tags: ['Nodes'],
      summary: 'Get inherited node properties for a node',
      description:
        'This API returns all node properties for a node, including group inherited ones.',
      successDescription: 'Node',
    })
    .input(type({ nodeId: type('string') }))
    .output(
      type({
        action: type("'nodeInheritedProperties'").describe('The id of the action'),
        data: type(NodeInheritedPropertiesSchema)
          .array()
          .describe('Information about the node inherited properties'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getParameters: oc
    .route({
      method: 'GET',
      path: '/parameters',
      tags: ['Parameters'],
      summary: 'List all global parameters',
      description: 'Get the current value of all the global parameters',
      successDescription: 'Settings',
    })
    .output(
      type({
        action: type("'listParameters'").describe('The id of the action'),
        data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  putParameters: oc
    .route({
      method: 'PUT',
      path: '/parameters',
      tags: ['Parameters'],
      summary: 'Create a new parameter',
      description: 'Create a new global parameter',
      successDescription: 'Settings',
    })
    .input(ParameterSchema)
    .output(
      type({
        action: type("'createParameter'").describe('The id of the action'),
        data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
        id: type('string').describe('Id of the parameter'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getParametersParameterId: oc
    .route({
      method: 'GET',
      path: '/parameters/{parameterId}',
      tags: ['Parameters'],
      summary: 'Get the value of a parameter',
      description: 'Get the current value of a given parameter',
      successDescription: 'Settings',
    })
    .input(type({ parameterId: type('string') }))
    .output(
      type({
        action: type("'parameterDetails'").describe('The id of the action'),
        data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
        id: type('string').describe('Id of the parameter'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postParametersParameterId: oc
    .route({
      method: 'POST',
      path: '/parameters/{parameterId}',
      tags: ['Parameters'],
      summary: "Update a parameter's value",
      description: 'Update the properties of a parameter',
      successDescription: 'Settings',
    })
    .input(type({ parameterId: type('string') }))
    .output(
      type({
        action: type("'updateParameter'").describe('The id of the action'),
        data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
        id: type('string').describe('Id of the parameter'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteParametersParameterId: oc
    .route({
      method: 'DELETE',
      path: '/parameters/{parameterId}',
      tags: ['Parameters'],
      summary: 'Delete a parameter',
      description: 'Delete an existing parameter',
      successDescription: 'Settings',
    })
    .input(type({ parameterId: type('string') }))
    .output(
      type({
        action: type("'deleteParameter'").describe('The id of the action'),
        data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
        id: type('string').describe('Id of the parameter'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getRules: oc
    .route({
      method: 'GET',
      path: '/rules',
      tags: ['Rules'],
      summary: 'List all rules',
      description: 'List all rules',
      successDescription: 'Rules information',
    })
    .output(
      type({
        action: type("'listRules'").describe('The id of the action'),
        data: type({ rules: type(RuleSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  putRules: oc
    .route({
      method: 'PUT',
      path: '/rules',
      tags: ['Rules'],
      summary: 'Create a rule',
      description: 'Create a new rule. You can specify a source rule to clone it.',
      successDescription: 'Rules information',
    })
    .input(RuleNewSchema)
    .output(
      type({
        action: type("'createRule'").describe('The id of the action'),
        data: type({ rules: type(RuleSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  putRulesCategories: oc
    .route({
      method: 'PUT',
      path: '/rules/categories',
      tags: ['Rules'],
      summary: 'Create a rule category',
      description: 'Create a new rule category',
      successDescription: 'Rules category information',
    })
    .input(RuleCategorySchema)
    .output(
      type({
        action: type("'CreateRuleCategory'").describe('The id of the action'),
        data: type({ ruleCategories: type(RuleCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getRulesCategoriesRuleCategoryId: oc
    .route({
      method: 'GET',
      path: '/rules/categories/{ruleCategoryId}',
      tags: ['Rules'],
      summary: 'Get rule category details',
      description: 'Get detailed information about a rule category',
      successDescription: 'Rules category information',
    })
    .input(type({ ruleCategoryId: type('string.uuid').describe('Rule category id') }))
    .output(
      type({
        action: type("'GetRuleCategoryDetails'").describe('The id of the action'),
        data: type({ rulesCategories: type(RuleCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postRulesCategoriesRuleCategoryId: oc
    .route({
      method: 'POST',
      path: '/rules/categories/{ruleCategoryId}',
      tags: ['Rules'],
      summary: 'Update rule category details',
      description: 'Update detailed information about a rule category',
      successDescription: 'Rules category information',
    })
    .input(
      type({
        ruleCategoryId: type('string.uuid').describe('Rule category id'),
        'description?': type('string').describe('Rules category description'),
        name: type('string').describe('Name of the rule category'),
        parent: type('string.uuid').describe('The parent category of the rules'),
      }),
    )
    .output(
      type({
        action: type("'UpdateRuleCategory'").describe('The id of the action'),
        data: type({ ruleCategories: type(RuleCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteRulesCategoriesRuleCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/rules/categories/{ruleCategoryId}',
      tags: ['Rules'],
      summary: 'Delete group category',
      description:
        'Delete a group category. It must have no child groups and no children categories.',
      successDescription: 'Groups category information',
    })
    .input(type({ ruleCategoryId: type('string.uuid').describe('Rule category id') }))
    .output(
      type({
        action: type("'DeleteRuleCategory'").describe('The id of the action'),
        data: type({ groupCategories: type(RuleCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getRulesTree: oc
    .route({
      method: 'GET',
      path: '/rules/tree',
      tags: ['Rules'],
      summary: 'Get rules tree',
      description: 'Get all available rules and their categories in a tree',
      successDescription: 'Rules information',
    })
    .output(
      type({
        action: type("'GetRuleTree'").describe('The id of the action'),
        data: type({ ruleCategories: type({}).describe('Rule tree') }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/rules/{ruleId}',
      tags: ['Rules'],
      summary: 'Get a rule details',
      description: 'Get the details of a rule',
      successDescription: 'Rules information',
    })
    .input(type({ ruleId: type('string.uuid') }))
    .output(
      type({
        action: type("'ruleDetails'").describe('The id of the action'),
        data: type({ rules: type(RuleSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postRulesRuleId: oc
    .route({
      method: 'POST',
      path: '/rules/{ruleId}',
      tags: ['Rules'],
      summary: 'Update a rule details',
      description: 'Update the details of a rule',
      successDescription: 'Rules information',
    })
    .input(
      type({
        ruleId: type('string.uuid'),
        'category?': type('string.uuid').describe('The parent category id.'),
        'directives?': type(type('string').describe('Directive id'))
          .array()
          .describe('Directives linked to the rule'),
        'displayName?': type('string').describe('Rule name'),
        'enabled?': type('boolean').describe('Is the rule enabled'),
        'id?': type('string.uuid').describe('Rule id'),
        'longDescription?': type('string').describe('Rule documentation'),
        'shortDescription?': type('string').describe('One line rule description'),
        'system?': type('boolean').describe('If true it is an internal Rudder rule'),
        'tags?': type(
          type({ 'name?': type('string').describe('Value of the `name` key') }),
        ).array(),
        'targets?': RuleTargetsSchema,
      }),
    )
    .output(
      type({
        action: type("'updateRule'").describe('The id of the action'),
        data: type({ rules: type(RuleWithCategorySchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/rules/{ruleId}',
      tags: ['Rules'],
      summary: 'Delete a rule',
      description: 'Delete a rule.',
      successDescription: 'Rules information',
    })
    .input(type({ ruleId: type('string.uuid') }))
    .output(
      type({
        action: type("'deleteRule'").describe('The id of the action'),
        data: type({ rules: type(RuleSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postScaleoutrelayDemoteNodeId: oc
    .route({
      method: 'POST',
      path: '/scaleoutrelay/demote/{nodeId}',
      tags: ['🧩 Scale out Relay'],
      summary: 'Demote a relay to simple node',
      description: 'Demote a relay to a simple node.',
      successDescription: 'Demote to node response',
    })
    .input(type({ nodeId: type('string') }))
    .output(
      type({
        action: type("'demoteToNode'").describe('The id of the action'),
        data: type('string').describe('Success or error message'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postScaleoutrelayPromoteNodeId: oc
    .route({
      method: 'POST',
      path: '/scaleoutrelay/promote/{nodeId}',
      tags: ['🧩 Scale out Relay'],
      summary: 'Promote a node to relay',
      description: 'Promote a node to relay',
      successDescription: 'Promote response',
    })
    .input(type({ nodeId: type('string') }))
    .output(
      type({
        action: type("'promoteToRelay'").describe('The id of the action'),
        data: type('string').describe('Success or error message'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getSecret: oc
    .route({
      method: 'GET',
      path: '/secret/',
      tags: ['🧩 Secret Management'],
      summary: 'List all secrets',
      description: 'Get the list of all secrets without their value',
      successDescription: 'Secrets information',
    })
    .output(
      type({
        action: type("'getAllSecrets'").describe('The id of the action'),
        data: type({
          secrets: type(
            type({
              description: type('string').describe(
                'The description of the secret to identify it more easily',
              ),
              name: type('string').describe(
                'The name of the secret used as a reference on the value',
              ),
            }),
          )
            .array()
            .describe('List of API version and status'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSecret: oc
    .route({
      method: 'POST',
      path: '/secret/',
      tags: ['🧩 Secret Management'],
      summary: 'Update a secret',
      description: 'Update a secret and override the value, the name cannot be overridden',
      successDescription: 'Secrets information',
    })
    .input(SecretsSchema)
    .output(
      type({
        action: type("'updateSecret'").describe('The id of the action'),
        data: type({
          secrets: type(
            type({
              description: type('string').describe(
                'The description of the secret to identify it more easily',
              ),
              name: type('string').describe(
                'The name of the secret used as a reference on the value',
              ),
            }),
          )
            .array()
            .describe('List of API version and status'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  putSecret: oc
    .route({
      method: 'PUT',
      path: '/secret/',
      tags: ['🧩 Secret Management'],
      summary: 'Create a secret',
      description: 'Add a secret',
      successDescription: 'Secrets information',
    })
    .input(SecretsSchema)
    .output(
      type({
        action: type("'addSecret'").describe('The id of the action'),
        data: type({
          secrets: type(
            type({
              description: type('string').describe(
                'The description of the secret to identify it more easily',
              ),
              name: type('string').describe(
                'The name of the secret used as a reference on the value',
              ),
            }),
          )
            .array()
            .describe('List of API version and status'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getSecretName: oc
    .route({
      method: 'GET',
      path: '/secret/{name}',
      tags: ['🧩 Secret Management'],
      summary: 'Get one secret',
      description: 'Get one secret by his unique name',
      successDescription: 'Secret information',
    })
    .input(type({ name: type('string') }))
    .output(
      type({
        action: type("'getSecret'").describe('The id of the action'),
        data: type({
          secrets: type(
            type({
              description: type('string').describe(
                'The description of the secret to identify it more easily',
              ),
              name: type('string').describe(
                'The name of the secret used as a reference on the value',
              ),
            }),
          )
            .array()
            .describe('List of API version and status'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteSecretName: oc
    .route({
      method: 'DELETE',
      path: '/secret/{name}',
      tags: ['🧩 Secret Management'],
      summary: 'Delete a secret',
      description: 'Remove the secret by his unique name',
      successDescription: 'Secret information',
    })
    .input(type({ name: type('string') }))
    .output(
      type({
        action: type("'deleteSecret'").describe('The id of the action'),
        data: type({
          secrets: type(
            type({
              description: type('string').describe(
                'The description of the secret to identify it more easily',
              ),
              name: type('string').describe(
                'The name of the secret used as a reference on the value',
              ),
            }),
          )
            .array()
            .describe('List of API version and status'),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/settings',
      tags: ['Settings'],
      summary: 'List all settings',
      description: 'Get the current value of all the settings',
      successDescription: 'Settings',
    })
    .output(
      type({
        action: type("'getAllSettings'").describe('The id of the action'),
        data: type({
          settings: type({
            'allowed_networks?': type(
              type({
                'allowed_networks?': type(
                  type('string').describe(
                    'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                  ),
                )
                  .array()
                  .describe('List of allowed networks'),
                'id?': type('string').describe('Rudder id of the policy server'),
              }),
            )
              .array()
              .describe('List of allowed networks for each policy server (root and relays)'),
            'change_message_prompt?': type('string').describe('Explanation to display'),
            'display_recent_changes_graphs?': type('boolean').describe('Display changes graphs'),
            'enable_change_message?': type('boolean').describe('Enable change audit logs'),
            'enable_change_request?': type('boolean').describe('Enable Change Requests'),
            'enable_javascript_directives?': type('string').describe(
              'Enable script evaluation in Directives',
            ),
            'enable_self_deployment?': type('boolean').describe('Allow self deployment'),
            'enable_self_validation?': type('boolean').describe('Allow self validation'),
            'first_run_hour?': type('number.integer').describe('First agent run time - hour'),
            'first_run_minute?': type('number.integer').describe('First agent run time - minute'),
            'global_policy_mode?': type("'enforce' | 'audit'").describe(
              'Define the default setting for global policy mode',
            ),
            'global_policy_mode_overridable?': type('boolean').describe(
              'Allow overrides on this default setting',
            ),
            'heartbeat_frequency?': type('number.integer').describe(
              'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
            ),
            'mandatory_change_message?': type('boolean').describe('Make message mandatory'),
            'modified_file_ttl?': type('number.integer').describe(
              'Number of days to retain modified files',
            ),
            'node_accept_duplicated_hostname?': type('boolean').describe(
              'Allow acceptation of a pending node when another one with the same hostname is already accepted',
            ),
            'node_onaccept_default_policyMode?': type("'default' | 'enforce' | 'audit'").describe(
              'Default policy mode for accepted node',
            ),
            'node_onaccept_default_state?': type(
              "'enabled' | 'ignored' | 'empty-policies' | 'initializing' | 'preparing-eol'",
            ).describe('Set default state for node when they are accepted within Rudder'),
            'output_file_ttl?': type('number.integer').describe(
              'Number of days to retain agent output files',
            ),
            'relay_server_synchronization_method?': type(
              "'classic' | 'rsync' | 'disabled'",
            ).describe(
              'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
            ),
            'relay_server_synchronize_policies?': type('boolean').describe(
              "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
            ),
            'relay_server_synchronize_shared_files?': type('boolean').describe(
              "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
            ),
            'reporting_mode?': type(
              "'full-compliance' | 'changes-only' | 'reports-disabled'",
            ).describe('Compliance reporting mode'),
            'require_time_synchronization?': type('boolean').describe(
              'Require time synchronization between nodes and policy server',
            ),
            'rudder_compute_changes?': type('boolean').describe(
              'Compute list of changes (repaired reports) per rule',
            ),
            'rudder_compute_dyngroups_max_parallelism?': type('string').describe(
              'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
            ),
            'rudder_generation_compute_dyngroups?': type('boolean').describe(
              'Recompute all dynamic groups at the start of policy generation',
            ),
            'rudder_generation_continue_on_error?': type('boolean').describe(
              'Policy generation continues on error during NodeConfiguration evaluation',
            ),
            'rudder_generation_delay?': type('string').describe(
              'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
            ),
            'rudder_generation_js_timeout?': type('number.integer').describe(
              'Policy generation JS evaluation of directive parameter timeout in seconds',
            ),
            'rudder_generation_max_parallelism?': type('string').describe(
              'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
            ),
            'rudder_generation_policy?': type('string').describe(
              "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
            ),
            'rudder_report_protocol_default?': type("'HTTPS' | 'SYSLOG'").describe(
              'Default reporting protocol used',
            ),
            'rudder_save_db_compliance_details?': type('boolean').describe(
              'Store all compliance details in database',
            ),
            'rudder_save_db_compliance_levels?': type('boolean').describe(
              'Store all compliance levels in database',
            ),
            'rudder_verify_certificates?': type('boolean').describe(
              'Enforce certificate validation in all HTTPS calls',
            ),
            'run_frequency?': type('number.integer').describe(
              'Agent run schedule - time between agent runs (in minutes)',
            ),
            'send_metrics?': type('string').describe('Send anonymous usage statistics'),
            'splay_time?': type('number.integer').describe(
              'Maximum delay after scheduled run time (random interval)',
            ),
            'unexpected_unbound_var_values?': type('boolean').describe(
              'Allows multiple reports for configuration based on a multivalued variable',
            ),
          }),
        }).describe('Information about the setting'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getSettingsAllowedNetworksNodeId: oc
    .route({
      method: 'GET',
      path: '/settings/allowed_networks/{nodeId}',
      tags: ['Settings'],
      summary: 'Get allowed networks for a policy server',
      description: 'Get the list of allowed networks for a policy server',
      successDescription: 'Allowed Networks',
    })
    .input(type({ nodeId: type('string') }))
    .output(
      type({
        action: type("'getAllowedNetworks'").describe('The id of the action'),
        data: type({
          settings: type({
            allowed_networks: type('unknown[]').describe('Array of allowed networks'),
          }),
        }).describe('Information about the allowed_networks settings'),
        id: type('string').describe('Target policy server ID'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSettingsAllowedNetworksNodeId: oc
    .route({
      method: 'POST',
      path: '/settings/allowed_networks/{nodeId}',
      tags: ['Settings'],
      summary: 'Set allowed networks for a policy server',
      description: 'Set the list of allowed networks for a policy server',
      successDescription: 'Allowed Networks',
    })
    .input(
      type({
        nodeId: type('string'),
        'value?': type({}).describe('New value of the allowed networks'),
      }),
    )
    .output(
      type({
        action: type("'modifyAllowedNetworks'").describe('The id of the action'),
        data: type({
          'allowed_networks?': type('unknown[]').describe('Array of allowed networks'),
          settings: 'unknown',
        }).describe('Information about the allowed_networks settings'),
        'id?': type('string').describe('The id of the modified node'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSettingsAllowedNetworksNodeIdDiff: oc
    .route({
      method: 'POST',
      path: '/settings/allowed_networks/{nodeId}/diff',
      tags: ['Settings'],
      summary: 'Modify allowed networks for a policy server',
      description: 'Add or delete allowed networks for a policy server',
      successDescription: 'Allowed Networks',
    })
    .input(
      type({
        nodeId: type('string'),
        'allowed_networks?': type({
          'add?': type('unknown[]').describe(
            'List of networks to add to existing allowed networks for that server',
          ),
          'delete?': type('unknown[]').describe(
            'List of networks to remove from existing allowed networks for that server',
          ),
        }),
      }),
    )
    .output(
      type({
        action: type("'modifySetting'").describe('The id of the action'),
        data: type({
          'allowed_networks?': type('unknown[]').describe('Array of allowed networks'),
          settings: 'unknown',
        }).describe('Information about the allowed_networks settings'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getSettingsSettingId: oc
    .route({
      method: 'GET',
      path: '/settings/{settingId}',
      tags: ['Settings'],
      summary: 'Get the value of a setting',
      description: 'Get the current value of a specific setting',
      successDescription: 'Settings',
    })
    .input(type({ settingId: type('string') }))
    .output(
      type({
        action: type("'getSetting'").describe('The id of the action'),
        data: type({
          'settingId?': type('string').describe('Id and value of the property'),
          settings: 'unknown',
        }).describe('Information about the setting'),
        id: type('string').describe('Id of the setting'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSettingsSettingId: oc
    .route({
      method: 'POST',
      path: '/settings/{settingId}',
      tags: ['Settings'],
      summary: 'Set the value of a setting',
      description: 'Set the current value of a specific setting',
      successDescription: 'Settings',
    })
    .input(
      type({
        settingId: type('string'),
        'value?': type('string').describe('New value of the setting'),
      }),
    )
    .output(
      type({
        action: type("'modifySetting'").describe('The id of the action'),
        data: type({
          'settingId?': type('string').describe('Id and value of the property'),
          settings: 'unknown',
        }).describe('Information about the setting'),
        id: type('string').describe('Id of the setting'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getStatus: oc.route({
    method: 'GET',
    path: '/status',
    tags: ['Status'],
    summary: 'Check if Rudder is alive',
    description:
      "An unauthenticated API to check if Rudder web application is up and running. Be careful: this API does not follow other Rudder's API convention: \n- it is not versioned, so the path is just `/api/status`;\n- it returns a plain text message.",
    successDescription: 'OK status message',
  }),
  getSystemArchivesArchiveKind: oc
    .route({
      method: 'GET',
      path: '/system/archives/{archiveKind}',
      tags: ['System'],
      summary: 'List archives',
      description: 'List configuration archives',
      successDescription: 'Success',
    })
    .input(type({ archiveKind: type("'full' | 'groups' | 'rules' | 'directives' | 'parameters'") }))
    .output(
      type({
        action: type(
          "'archiveFull' | 'archiveGroups' | 'archiveRules' | 'archiveDirectives' | 'archiveParameters'",
        ).describe('The kind of the archive'),
        data: type({
          full: type(type({ commiter: 'string', gitCommit: 'string', id: 'string' })).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSystemArchivesArchiveKind: oc
    .route({
      method: 'POST',
      path: '/system/archives/{archiveKind}',
      tags: ['System'],
      summary: 'Create an archive',
      description: 'Create new archive of the given kind',
      successDescription: 'Success',
    })
    .input(type({ archiveKind: type("'full' | 'groups' | 'rules' | 'directives' | 'parameters'") }))
    .output(
      type({
        action: type(
          "'archiveFull' | 'archiveGroups' | 'archiveRules' | 'archiveDirectives' | 'archiveParameters'",
        ).describe('The kind of the archive'),
        data: type({ full: type({ commiter: 'string', gitCommit: 'string', id: 'string' }) }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSystemArchivesArchiveKindRestoreArchiveRestoreKind: oc
    .route({
      method: 'POST',
      path: '/system/archives/{archiveKind}/restore/{archiveRestoreKind}',
      tags: ['System'],
      summary: 'Restore an archive',
      description: 'Restore an archive of the given kind for the given moment',
      successDescription: 'Success',
    })
    .input(
      type({
        archiveKind: type("'full' | 'groups' | 'rules' | 'directives' | 'parameters'"),
        archiveRestoreKind: type("'latestArchive' | 'latestCommit' | 'archive ID'").describe(
          'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
        ),
      }),
    )
    .output(
      type({
        action: type(
          "'restoreFullLatestArchive' | 'restoreGroupLatestArchive' | 'restoreRulesLatestArchive' | 'restoreDirectivesLatestArchive' | 'restoreParametersLatestArchive' | 'restoreFullLatestCommit' | 'restoreGroupLatestCommit' | 'restoreRulesLatestCommit' | 'restoreDirectivesLatestCommit' | 'restoreParametersLatestCommit' | 'archiveFullDateRestore' | 'archiveGroupDateRestore' | 'archiveRulesDateRestore' | 'archiveDirectivesDateRestore' | 'archiveParametersDateRestore'",
        ).describe('The kind of the archive'),
        data: type({
          'directive?': 'string',
          'full?': 'string',
          'groups?': 'string',
          'parameters?': 'string',
          'rules?': 'string',
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getSystemArchivesArchiveKindZipCommitId: oc
    .route({
      method: 'GET',
      path: '/system/archives/{archiveKind}/zip/{commitId}',
      tags: ['System'],
      summary: 'Get an archive as a ZIP',
      description: 'Get an archive of the given kind as a zip',
      successDescription: 'Success',
    })
    .input(
      type({
        archiveKind: type("'full' | 'groups' | 'rules' | 'directives' | 'parameters'"),
        commitId: type('string'),
      }),
    ),
  getSystemHealthcheck: oc
    .route({
      method: 'GET',
      path: '/system/healthcheck',
      tags: ['System'],
      summary: 'Get healthcheck',
      description: 'Run and get the result of all checks',
      successDescription: 'Healthcheck information',
    })
    .output(
      type({
        action: type("'getHealthcheckResult'").describe('The id of the action'),
        data: type(CheckSchema).array(),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getSystemInfo: oc
    .route({
      method: 'GET',
      path: '/system/info',
      tags: ['System'],
      summary: 'Get server information',
      description: 'Get information about the server version',
      successDescription: 'Service information',
    })
    .output(
      type({
        action: type("'getSystemInfo'").describe('The id of the action'),
        data: type({
          rudder: type({
            'build-time': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            'full-version': 'string',
            'major-version': 'string',
          }),
        }).describe('Information about the service'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSystemMaintenancePurgeSoftware: oc
    .route({
      method: 'POST',
      path: '/system/maintenance/purgeSoftware',
      tags: ['System'],
      summary: 'Trigger batch for cleaning unreferenced software',
      description: 'Start the software cleaning batch asynchronously.',
      successDescription: 'Purge Software',
    })
    .output(
      type({
        action: type("'purgeSoftware'").describe('The id of the action'),
        data: type(type('string').describe('a success message.')).array(),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSystemRegeneratePolicies: oc
    .route({
      method: 'POST',
      path: '/system/regenerate/policies',
      tags: ['System'],
      summary: 'Trigger a new policy generation',
      description: 'Trigger a full policy generation',
      successDescription: 'Success',
    })
    .output(
      type({
        action: type("'regeneratePolicies'").describe('The id of the action'),
        data: type({ policies: "'Started'" }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSystemReload: oc
    .route({
      method: 'POST',
      path: '/system/reload',
      tags: ['System'],
      summary: 'Reload both techniques and dynamic groups',
      description: 'Reload both techniques and dynamic groups',
      successDescription: 'Service reload',
    })
    .output(
      type({
        action: type("'reloadAll'").describe('The id of the action'),
        data: type({ groups: "'Started'", techniques: "'Started'" }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSystemReloadGroups: oc
    .route({
      method: 'POST',
      path: '/system/reload/groups',
      tags: ['System'],
      summary: 'Reload dynamic groups',
      description: 'Reload dynamic groups',
      successDescription: 'Service reload',
    })
    .output(
      type({
        action: type("'reloadGroups'").describe('The id of the action'),
        data: type({ groups: "'Started'" }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSystemReloadTechniques: oc
    .route({
      method: 'POST',
      path: '/system/reload/techniques',
      tags: ['System'],
      summary: 'Reload techniques',
      description: 'Reload techniques from local technique library',
      successDescription: 'Service reload',
    })
    .output(
      type({
        action: type("'reloadTechniques'").describe('The id of the action'),
        data: type({ techniques: "'Started'" }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getSystemStatus: oc
    .route({
      method: 'GET',
      path: '/system/status',
      tags: ['System'],
      summary: 'Get server status',
      description: 'Get information about current server status',
      successDescription: 'Service status',
    })
    .output(
      type({
        action: type("'getStatus'").describe('The id of the action'),
        data: type({ 'global?': "'OK'" }).describe('Status of the service'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postSystemUpdatePolicies: oc
    .route({
      method: 'POST',
      path: '/system/update/policies',
      tags: ['System'],
      summary: 'Trigger update of policies',
      description: 'Update configuration policies if needed',
      successDescription: 'Success',
    })
    .output(
      type({
        action: type("'updatePolicies'").describe('The id of the action'),
        data: type({ policies: "'Started'" }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getTechniques: oc
    .route({
      method: 'GET',
      path: '/techniques',
      tags: ['Techniques'],
      summary: 'List all techniques',
      description: 'List all technique with their versions',
      successDescription: 'Techniques information',
    })
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: TechniquesSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  putTechniques: oc
    .route({
      method: 'PUT',
      path: '/techniques',
      tags: ['Techniques'],
      summary: 'Create technique',
      description: 'Create a new technique in Rudder from a technique in the technique editor',
      successDescription: 'Versions information',
    })
    .input(TechniquesSchema)
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: type({ technique: EditorTechniqueSchema }) }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getTechniquesCategories: oc
    .route({
      method: 'GET',
      path: '/techniques/categories',
      tags: ['Techniques'],
      summary: 'List categories',
      description: 'Get all technique categories',
      successDescription: 'Categories information',
    })
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniqueCategories: CategoriesTreeSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postTechniquesReload: oc
    .route({
      method: 'POST',
      path: '/techniques/reload',
      tags: ['Techniques'],
      summary: 'Reload techniques',
      description: 'Reload all techniques metadata from file system',
      successDescription: 'Techniques information',
    })
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: TechniquesSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getTechniquesVersions: oc
    .route({
      method: 'GET',
      path: '/techniques/versions',
      tags: ['Techniques'],
      summary: 'List versions',
      description: 'List all techniques version',
      successDescription: 'Versions information',
    })
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: TechniquesVersionsSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getTechniquesTechniqueId: oc
    .route({
      method: 'GET',
      path: '/techniques/{techniqueId}',
      tags: ['Techniques'],
      summary: 'Technique metadata by ID',
      description: "Get each Technique's versions with their metadata by ID",
      successDescription: 'Techniques information',
    })
    .input(type({ techniqueId: type('string').describe('Technique ID') }))
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({
          techniques: type(type({ JREditorTechnique: EditorTechniqueSchema })).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getTechniquesTechniqueIdDirectives: oc
    .route({
      method: 'GET',
      path: '/techniques/{techniqueId}/directives',
      tags: ['Techniques'],
      summary: 'List all directives based on a technique',
      description: 'List all directives based on all version of a technique',
      successDescription: 'Techniques information',
    })
    .input(type({ techniqueId: type('string').describe('Technique ID') }))
    .output(
      type({
        action: type("'listTechniquesDirectives'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getTechniquesTechniqueIdTechniqueVersion: oc
    .route({
      method: 'GET',
      path: '/techniques/{techniqueId}/{techniqueVersion}',
      tags: ['Techniques'],
      summary: 'Technique metadata by version and ID',
      description: 'Get Technique metadata',
      successDescription: 'Techniques information',
    })
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({
          techniques: type(type({ JREditorTechnique: EditorTechniqueSchema })).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postTechniquesTechniqueIdTechniqueVersion: oc
    .route({
      method: 'POST',
      path: '/techniques/{techniqueId}/{techniqueVersion}',
      tags: ['Techniques'],
      summary: 'Update technique',
      description: 'Update technique created with technique editor',
      successDescription: 'Versions information',
    })
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: type({ technique: EditorTechniqueSchema }) }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteTechniquesTechniqueIdTechniqueVersion: oc
    .route({
      method: 'DELETE',
      path: '/techniques/{techniqueId}/{techniqueVersion}',
      tags: ['Techniques'],
      summary: 'Delete technique',
      description: 'Delete a technique from technique editor',
      successDescription: 'Deletion information',
    })
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({
          'techniques?': type({
            id: type('string').describe('Deleted technique ID'),
            version: type('string').describe('Deleted technique version'),
          }),
          resources: 'unknown',
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getTechniquesTechniqueIdTechniqueVersionDirectives: oc
    .route({
      method: 'GET',
      path: '/techniques/{techniqueId}/{techniqueVersion}/directives',
      tags: ['Techniques'],
      summary: 'List all directives based on a version of a technique',
      description: 'List all directives based on a version of a technique',
      successDescription: 'Techniques information',
    })
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniqueDirectives'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getTechniquesTechniqueIdTechniqueVersionResources: oc
    .route({
      method: 'GET',
      path: '/techniques/{techniqueId}/{techniqueVersion}/resources',
      tags: ['Techniques'],
      summary: "Technique's resources",
      description: 'Get currently deployed resources of a technique',
      successDescription: 'Resources information',
    })
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ resources: TechniquesResourcesSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getTechniquesTechniqueIdTechniqueVersionRevisions: oc
    .route({
      method: 'GET',
      path: '/techniques/{techniqueId}/{techniqueVersion}/revisions',
      tags: ['Techniques'],
      summary: "Technique's revisions",
      description: 'Get revisions for given technique',
      successDescription: 'Versions information',
    })
    .input(
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    )
    .output(
      type({
        action: type("'listTechniques'").describe('The id of the action'),
        data: type({ techniques: TechniquesRevisionsSchema }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postUsermanagement: oc
    .route({
      method: 'POST',
      path: '/usermanagement',
      tags: ['🧩 User Management'],
      summary: 'Add user',
      description: 'Add a new user',
      successDescription: 'Updated',
    })
    .input(UsersSchema)
    .output(
      type({
        action: type("'addUser'").describe('The id of the action'),
        data: type({
          addedUser: type({
            'password?': type('string').describe(
              'this password will be hashed for you if the `isPreHashed` is set on false',
            ),
            'role?': type('string[]').describe("defined user's permissions"),
            'username?': 'string',
          }),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getUsermanagementRoles: oc
    .route({
      method: 'GET',
      path: '/usermanagement/roles',
      tags: ['🧩 User Management'],
      summary: 'List all roles',
      description: 'Get all available roles and their rights',
      successDescription: 'Roles information',
    })
    .output(
      type({
        action: type("'getRole'").describe('The id of the action'),
        data: type(
          type({
            id: type("'inventory' | 'compliance' | 'administrator' | 'etc'").describe(
              'Name of the role',
            ),
            rights: type("'node_read' | 'userAccount_all'").array().describe("Role's rights"),
          }),
        ).array(),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postUsermanagementUpdateUsername: oc
    .route({
      method: 'POST',
      path: '/usermanagement/update/{username}',
      tags: ['🧩 User Management'],
      summary: "Update user's infos",
      description:
        'Rename, change password (pre-hashed or not) and change permission of an user. If a parameter is empty, it will be ignored.',
      successDescription: 'Updated',
    })
    .input(
      type({
        username: type('string'),
        'isPreHahed?': type('false | true').describe(
          'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
        ),
        'password?': type('string').describe(
          'this password will be hashed for you if the `isPreHashed` is set on false',
        ),
        'role?': type('string[]').describe("Defined user's permissions"),
      }),
    )
    .output(
      type({
        action: type("'updateUser'").describe('The id of the action'),
        data: type({
          updatedUser: type({
            password: type('string').describe('New password given'),
            role: type('string[]').describe("defined user's permissions"),
            username: type('string').describe('New Username'),
          }),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getUsermanagementUsers: oc
    .route({
      method: 'GET',
      path: '/usermanagement/users',
      tags: ['🧩 User Management'],
      summary: 'List all users',
      description: 'Get the list of all present users and their permissions',
      successDescription: 'Users information',
    })
    .output(
      type({
        action: type("'getUserInfo'").describe('The id of the action'),
        data: type({
          digest: "'BCRYPT' | 'SHA512' | 'SHA256' | 'SHA1' | 'MD5'",
          users: type(UsersSchema).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getUsermanagementUsersReload: oc
    .route({
      method: 'GET',
      path: '/usermanagement/users/reload',
      tags: ['🧩 User Management'],
      summary: 'Reload user',
      description: 'Reload the users from the file system, in the configuration file',
      successDescription: 'Reload information',
    })
    .output(
      type({
        action: type("'reloadUserConf'").describe('The id of the action'),
        data: type({ reload: type({ status: 'string' }) }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteUsermanagementUsername: oc
    .route({
      method: 'DELETE',
      path: '/usermanagement/{username}',
      tags: ['🧩 User Management'],
      summary: 'Delete an user',
      description: 'Delete the user and his permissions',
      successDescription: 'Deleted user',
    })
    .input(type({ username: type('string') }))
    .output(
      type({
        action: type("'deleteUser'").describe('The id of the action'),
        data: type({
          deletedUser: type({ username: type('string').describe('Username of the deleted user') }),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['🧩 Change requests'],
      summary: 'List user',
      description: 'List all validated and unvalidated users',
      successDescription: 'List users',
    })
    .output(
      type({
        action: type("'listUsers'").describe('The id of the action'),
        data: type(ValidatedUserSchema).array(),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  postValidatedUsers: oc
    .route({
      method: 'POST',
      path: '/validatedUsers',
      tags: ['🧩 Change requests'],
      summary: 'Update validated user list',
      description: 'Add and remove user from validated users',
      successDescription: 'Updated',
    })
    .input(
      type({ validatedUsers: type('string[]').describe('list of user to put in validated list') }),
    )
    .output(
      type({
        action: type("'addUser'").describe('The id of the action'),
        data: ValidatedUserSchema,
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
  deleteValidatedUsersUsername: oc
    .route({
      method: 'DELETE',
      path: '/validatedUsers/{username}',
      tags: ['🧩 Change requests'],
      summary: 'Remove an user from validated user list',
      description: 'The user is again subject to workflow validation',
      successDescription: 'Removed user',
    })
    .input(type({ username: type('string') }))
    .output(
      type({
        action: type("'listUsers'").describe('The id of the action'),
        data: type('string').describe('the user removed from validated list'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    ),
}
