import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        action: z.literal('listChangeRequests').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(ChangeRequestSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        rules: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            ),
          )
          .exactOptional(),
        directives: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            ),
          )
          .exactOptional(),
        techniques: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            ),
          )
          .exactOptional(),
        groups: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['all (default)', 'none', 'directives', 'techniques', 'groups'])),
            ),
          )
          .exactOptional(),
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
      z.object({
        action: z.literal('import').meta({ description: 'The id of the action' }),
        data: z
          .object({ archiveImported: z.boolean().exactOptional() })
          .meta({ description: 'Details about archive import process' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getBrandingConf').meta({ description: 'The id of the action' }),
        data: z.object({ branding: BrandingConfSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('updateBRandingConf').meta({ description: 'The id of the action' }),
        data: z.object({ branding: BrandingConfSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getBrandingConf').meta({ description: 'The id of the action' }),
        data: z.object({ branding: BrandingConfSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('changeRequestDetails').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(ChangeRequestSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
        description: z.string().meta({ description: 'Change request description' }).exactOptional(),
        name: z.string().meta({ description: 'Change request name' }).exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateChangeRequest').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(ChangeRequestSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('declineChangeRequest').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(ChangeRequestSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
        status: z
          .enum(['pending deployment', 'deployed'])
          .meta({ description: 'New status of the change request', examples: ['deployed'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('acceptChangeRequest').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(ChangeRequestSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('getGlobalCompliance').meta({ description: 'The id of the action' }),
        data: z.object({
          globalCompliance: z.object({
            compliance: z
              .number()
              .meta({
                description: 'Global compliance level (`-1` when no policies are defined)',
                examples: [57],
              }),
            complianceDetails: z
              .object({
                error: z
                  .float32()
                  .meta({ examples: [1.32] })
                  .exactOptional(),
                noReport: z
                  .float32()
                  .meta({ examples: [36.18] })
                  .exactOptional(),
                successAlreadyOK: z
                  .float32()
                  .meta({ examples: [48.68] })
                  .exactOptional(),
                successNotApplicable: z
                  .float32()
                  .meta({ examples: [5.92] })
                  .exactOptional(),
                successRepaired: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedMissingComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedUnknownComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        }),
        result: z
          .enum(['success', 'error'])
          .meta({ description: 'Result of the request', examples: ['success'] }),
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
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('getNodesCompliance').meta({ description: 'The id of the action' }),
        data: z.object({
          nodes: z.array(
            z.object({
              compliance: z
                .float32()
                .meta({ description: 'Rule compliance level', examples: [57.43] }),
              complianceDetails: z.object({
                error: z
                  .float32()
                  .meta({ examples: [1.32] })
                  .exactOptional(),
                noReport: z
                  .float32()
                  .meta({ examples: [36.18] })
                  .exactOptional(),
                successAlreadyOK: z
                  .float32()
                  .meta({ examples: [48.68] })
                  .exactOptional(),
                successNotApplicable: z
                  .float32()
                  .meta({ examples: [5.92] })
                  .exactOptional(),
                successRepaired: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedMissingComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedUnknownComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
              }),
              id: z
                .uuid()
                .meta({
                  description: 'id of the node',
                  examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
              mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: z
          .enum(['success', 'error'])
          .meta({ description: 'Result of the request', examples: ['success'] }),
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
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('getNodeCompliance').meta({ description: 'The id of the action' }),
        data: z.object({
          nodes: z.array(
            z.object({
              compliance: z
                .float32()
                .meta({ description: 'Rule compliance level', examples: [57.43] }),
              complianceDetails: z.object({
                error: z
                  .float32()
                  .meta({ examples: [1.32] })
                  .exactOptional(),
                noReport: z
                  .float32()
                  .meta({ examples: [36.18] })
                  .exactOptional(),
                successAlreadyOK: z
                  .float32()
                  .meta({ examples: [48.68] })
                  .exactOptional(),
                successNotApplicable: z
                  .float32()
                  .meta({ examples: [5.92] })
                  .exactOptional(),
                successRepaired: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedMissingComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedUnknownComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
              }),
              id: z
                .uuid()
                .meta({
                  description: 'id of the node',
                  examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
              mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: z
          .enum(['success', 'error'])
          .meta({ description: 'Result of the request', examples: ['success'] }),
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
      z.object({
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('getRulesCompliance').meta({ description: 'The id of the action' }),
        data: z.object({
          rules: z.array(
            z.object({
              compliance: z
                .float32()
                .meta({ description: 'Rule compliance level', examples: [57.43] }),
              complianceDetails: z.object({
                error: z
                  .float32()
                  .meta({ examples: [1.32] })
                  .exactOptional(),
                noReport: z
                  .float32()
                  .meta({ examples: [36.18] })
                  .exactOptional(),
                successAlreadyOK: z
                  .float32()
                  .meta({ examples: [48.68] })
                  .exactOptional(),
                successNotApplicable: z
                  .float32()
                  .meta({ examples: [5.92] })
                  .exactOptional(),
                successRepaired: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedMissingComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedUnknownComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
              }),
              id: z
                .uuid()
                .meta({
                  description: 'id of the rule',
                  examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
              mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: z
          .enum(['success', 'error'])
          .meta({ description: 'Result of the request', examples: ['success'] }),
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
      z.object({
        ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('getRuleCompliance').meta({ description: 'The id of the action' }),
        data: z.object({
          rules: z.array(
            z.object({
              compliance: z
                .float32()
                .meta({ description: 'Rule compliance level', examples: [57.43] }),
              complianceDetails: z.object({
                error: z
                  .float32()
                  .meta({ examples: [1.32] })
                  .exactOptional(),
                noReport: z
                  .float32()
                  .meta({ examples: [36.18] })
                  .exactOptional(),
                successAlreadyOK: z
                  .float32()
                  .meta({ examples: [48.68] })
                  .exactOptional(),
                successNotApplicable: z
                  .float32()
                  .meta({ examples: [5.92] })
                  .exactOptional(),
                successRepaired: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedMissingComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedUnknownComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
              }),
              id: z
                .uuid()
                .meta({
                  description: 'id of the rule',
                  examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
              mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: z
          .enum(['success', 'error'])
          .meta({ description: 'Result of the request', examples: ['success'] }),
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
      z.object({
        action: z.literal('getAllCve').meta({ description: 'The id of the action' }),
        data: z.object({ CVEs: z.array(CveDetailsSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('checkCVE').meta({ description: 'The id of the action' }),
        data: z.object({ cveChecks: z.array(CveCheckSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getCVECheckConfiguration').meta({ description: 'The id of the action' }),
        data: z.object({
          apiKey: z
            .string()
            .meta({ description: 'Token used by to contact the API to check CVE' })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description: 'Url used to check CVE',
              examples: ['https://api.rudder.io/cve/v1/'],
            })
            .exactOptional(),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z
        .object({
          apiKey: z
            .string()
            .meta({ description: 'Token used by to contact the API to check CVE' })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description: 'Url used to check CVE',
              examples: ['https://api.rudder.io/cve/v1/'],
            })
            .exactOptional(),
        })
        .meta({ description: 'CVE check config' }),
    )
    .output(
      z.object({
        action: z
          .literal('updateCVECheckConfiguration')
          .meta({ description: 'The id of the action' }),
        data: z.object({
          apiKey: z
            .string()
            .meta({ description: 'Token used by to contact the API to check CVE' })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description: 'Url used to check CVE',
              examples: ['https://api.rudder.io/cve/v1/'],
            })
            .exactOptional(),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getLastCVECheck').meta({ description: 'The id of the action' }),
        data: z.object({ CVEChecks: z.array(CveCheckSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z
        .object({
          cveIds: z
            .array(z.string().meta({ description: 'CVE id', examples: ['CVE-2019-5953'] }))
            .exactOptional(),
        })
        .meta({ description: 'cveList' }),
    )
    .output(
      z.object({
        action: z.literal('getCVEList').meta({ description: 'The id of the action' }),
        data: z.object({ CVEs: z.array(CveDetailsSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z
        .object({
          url: z
            .string()
            .meta({
              description: 'Url used to update CVE, will default to one set in config',
              examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
            })
            .exactOptional(),
          years: z
            .array(
              z
                .string()
                .meta({ description: 'Year of the CVE archive to download', examples: ['2019'] }),
            )
            .exactOptional(),
        })
        .meta({ description: 'CVE update config' }),
    )
    .output(
      z.object({
        action: z.literal('updateCVE').meta({ description: 'The id of the action' }),
        data: z.object({ CVEs: z.int().meta({ examples: [12345] }) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('readCVEfromFS').meta({ description: 'The id of the action' }),
        data: z.object({ CVEs: z.int().meta({ examples: [12345] }) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getAllDataSources').meta({ description: 'The id of the action' }),
        data: z.object({ datasources: z.array(DatasourceSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('createDataSource').meta({ description: 'The id of the action' }),
        data: z
          .object({ datasources: z.array(DatasourceSchema) })
          .meta({ description: 'Information about the data sources' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z
          .literal('ReloadAllDatasourcesAllNodes')
          .meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            examples: [
              'Data for all nodes, for all configured data sources are going to be updated',
            ],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }))
    .output(
      z.object({
        action: z
          .literal('ReloadOneDatasourceAllNodes')
          .meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            examples: [
              "Data for all nodes, for the 'test-data-source' data source are going to be updated",
            ],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }))
    .output(
      z.object({
        action: z.literal('getDataSource').meta({ description: 'The id of the action' }),
        data: z.object({ datasources: z.array(DatasourceSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        datasourceId: z.string().meta({ examples: ['test-data-source'] }),
        description: z
          .string()
          .meta({
            description: 'Description of the goal of the data source to create.',
            examples: ['Synchronize example data from the CMDB'],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Enable or disable data source.', examples: [true] })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier of the data source to create.',
            examples: ['test-data-source'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The human readable name of the data source to create.',
            examples: ['Test data source'],
          })
          .exactOptional(),
        runParameters: z
          .object({
            onGeneration: z
              .boolean()
              .meta({
                description: 'Trigger a fetch at the beginning of a policy generation',
                examples: [true],
              })
              .exactOptional(),
            onNewNode: z
              .boolean()
              .meta({
                description: 'Trigger a fetch when a new node is accepted, for that node',
                examples: [true],
              })
              .exactOptional(),
            schedule: z
              .object({
                type: z
                  .enum(['scheduled', 'notscheduled'])
                  .meta({
                    description:
                      '`scheduled` enables periodic update, `notscheduled` disables them',
                    examples: ['scheduled'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Configure if data source should be fetch periodically' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parameters to configure when the data source is fetched to update node properties.',
          })
          .exactOptional(),
        type: z
          .object({
            name: z
              .literal('HTTP')
              .meta({ description: 'Data source type name', examples: ['HTTP'] })
              .exactOptional(),
            parameters: z
              .object({
                checkSsl: z
                  .boolean()
                  .meta({
                    description:
                      'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
                    examples: [true],
                  })
                  .exactOptional(),
                headers: z
                  .array(
                    z.object({
                      name: z
                        .string()
                        .meta({ description: 'Name of the header', examples: ['X-API-Key'] })
                        .exactOptional(),
                      value: z
                        .string()
                        .meta({ description: 'Value of the header', examples: ['05ce8e3d9df6'] })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Represent HTTP headers for the query. Rudder expansion available.',
                  })
                  .exactOptional(),
                path: z
                  .string()
                  .meta({
                    description:
                      'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
                  })
                  .exactOptional(),
                requestMethod: z
                  .enum(['GET', 'POST'])
                  .meta({
                    description: 'HTTP method to use to contact the URL.',
                    examples: ['GET'],
                  })
                  .exactOptional(),
                requestMode: z
                  .object({
                    name: z
                      .literal('byNode')
                      .meta({ description: 'Node by node strategy', examples: ['byNode'] })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Configure the strategy used to query the HTTP data source.',
                  })
                  .exactOptional(),
                requestTimeout: z
                  .int()
                  .meta({ description: 'Timeout in seconds for each HTTP request', examples: [10] })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description: 'URL to contact. Rudder expansion available.',
                    examples: ['http://jsonplaceholder.typicode.com/users/1'],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
              })
              .exactOptional(),
          })
          .meta({ description: 'Define and configure data source type.' })
          .exactOptional(),
        updateTimeout: z
          .int()
          .meta({
            description:
              'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
            examples: [30],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateDataSource').meta({ description: 'The id of the action' }),
        data: z.object({ datasources: z.array(DatasourceSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }))
    .output(
      z.object({
        action: z.literal('deleteDataSource').meta({ description: 'The id of the action' }),
        data: z.object({ datasources: z.array(DatasourceSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listDirectives').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('createDirective').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('directiveDetails').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        displayName: z
          .string()
          .meta({
            description: 'Human readable name of the directive',
            examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Is the directive enabled', examples: [true] })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ description: 'Directive id', examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] })
          .exactOptional(),
        longDescription: z
          .string()
          .meta({
            description: 'Description of the technique (rendered as markdown)',
            examples: ['# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)'],
          })
          .exactOptional(),
        parameters: z
          .object({})
          .meta({
            description: 'Directive parameters (depends on the source technique)',
            examples: [
              {
                name: 'sections',
                sections: [
                  {
                    section: {
                      name: 'File to manage',
                      sections: [
                        {
                          section: {
                            name: 'File',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_PATH',
                                  value: '/root/test',
                                },
                              },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'File cleaning options',
                            vars: [
                              { var: { name: 'FILE_AND_FOLDER_DELETION_DAYS', value: '0' } },
                              { var: { name: 'FILE_AND_FOLDER_DELETION_OPTION', value: 'none' } },
                              { var: { name: 'FILE_AND_FOLDER_DELETION_PATTERN', value: '.*' } },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'Permissions',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_CHECK_PERMISSIONS',
                                  value: 'false',
                                },
                              },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_GROUP', value: '' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_OWNER', value: '' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_PERM', value: '000' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_RECURSIVE', value: '1' } },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'Post-modification hook',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_COMMAND',
                                  value: '',
                                },
                              },
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_RUN',
                                  value: 'false',
                                },
                              },
                            ],
                          },
                        },
                      ],
                      vars: [
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_ACTION', value: 'copy' } },
                        {
                          var: {
                            name: 'FILE_AND_FOLDER_MANAGEMENT_SOURCE',
                            value: '/vagrant/node.sh',
                          },
                        },
                        {
                          var: {
                            name: 'FILE_AND_FOLDER_MANAGEMENT_SYMLINK_ENFORCE',
                            value: 'false',
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            ],
          })
          .exactOptional(),
        policyMode: z
          .enum(['enforce', 'audit'])
          .meta({ description: 'Policy mode of the directive', examples: ['audit'] })
          .exactOptional(),
        priority: z
          .int()
          .min(0)
          .max(10)
          .meta({ description: 'Directive priority. `0` has highest priority.', examples: [5] })
          .exactOptional(),
        shortDescription: z
          .string()
          .meta({
            description: 'One line directive description',
            examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
          })
          .exactOptional(),
        system: z
          .boolean()
          .meta({ description: 'If true it is an internal Rudder directive', examples: [false] })
          .exactOptional(),
        tags: z
          .array(
            z
              .object({
                name: z
                  .string()
                  .meta({ description: 'Value of the `name` key', examples: ['value'] })
                  .exactOptional(),
              })
              .meta({ examples: [{ customer: 'MyCompany' }] }),
          )
          .exactOptional(),
        techniqueName: z
          .string()
          .meta({ description: 'Directive id', examples: ['userManagement'] })
          .exactOptional(),
        techniqueVersion: z
          .string()
          .meta({ description: 'Directive id', examples: ['8.0'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateDirective').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('deleteDirective').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        displayName: z
          .string()
          .meta({
            description: 'Human readable name of the directive',
            examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Is the directive enabled', examples: [true] })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ description: 'Directive id', examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] })
          .exactOptional(),
        longDescription: z
          .string()
          .meta({
            description: 'Description of the technique (rendered as markdown)',
            examples: ['# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)'],
          })
          .exactOptional(),
        parameters: z
          .object({})
          .meta({
            description: 'Directive parameters (depends on the source technique)',
            examples: [
              {
                name: 'sections',
                sections: [
                  {
                    section: {
                      name: 'File to manage',
                      sections: [
                        {
                          section: {
                            name: 'File',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_PATH',
                                  value: '/root/test',
                                },
                              },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'File cleaning options',
                            vars: [
                              { var: { name: 'FILE_AND_FOLDER_DELETION_DAYS', value: '0' } },
                              { var: { name: 'FILE_AND_FOLDER_DELETION_OPTION', value: 'none' } },
                              { var: { name: 'FILE_AND_FOLDER_DELETION_PATTERN', value: '.*' } },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'Permissions',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_CHECK_PERMISSIONS',
                                  value: 'false',
                                },
                              },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_GROUP', value: '' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_OWNER', value: '' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_PERM', value: '000' } },
                              { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_RECURSIVE', value: '1' } },
                            ],
                          },
                        },
                        {
                          section: {
                            name: 'Post-modification hook',
                            vars: [
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_COMMAND',
                                  value: '',
                                },
                              },
                              {
                                var: {
                                  name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_RUN',
                                  value: 'false',
                                },
                              },
                            ],
                          },
                        },
                      ],
                      vars: [
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_ACTION', value: 'copy' } },
                        {
                          var: {
                            name: 'FILE_AND_FOLDER_MANAGEMENT_SOURCE',
                            value: '/vagrant/node.sh',
                          },
                        },
                        {
                          var: {
                            name: 'FILE_AND_FOLDER_MANAGEMENT_SYMLINK_ENFORCE',
                            value: 'false',
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            ],
          })
          .exactOptional(),
        policyMode: z
          .enum(['enforce', 'audit'])
          .meta({ description: 'Policy mode of the directive', examples: ['audit'] })
          .exactOptional(),
        priority: z
          .int()
          .min(0)
          .max(10)
          .meta({ description: 'Directive priority. `0` has highest priority.', examples: [5] })
          .exactOptional(),
        shortDescription: z
          .string()
          .meta({
            description: 'One line directive description',
            examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
          })
          .exactOptional(),
        system: z
          .boolean()
          .meta({ description: 'If true it is an internal Rudder directive', examples: [false] })
          .exactOptional(),
        tags: z
          .array(
            z
              .object({
                name: z
                  .string()
                  .meta({ description: 'Value of the `name` key', examples: ['value'] })
                  .exactOptional(),
              })
              .meta({ examples: [{ customer: 'MyCompany' }] }),
          )
          .exactOptional(),
        techniqueName: z
          .string()
          .meta({ description: 'Directive id', examples: ['userManagement'] })
          .exactOptional(),
        techniqueVersion: z
          .string()
          .meta({ description: 'Directive id', examples: ['8.0'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('checkDirective').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listGroups').meta({ description: 'The id of the action' }),
        data: z.object({ groups: z.array(GroupSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('createGroup').meta({ description: 'The id of the action' }),
        data: z.object({ groups: z.array(GroupSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('CreateGroupCategory').meta({ description: 'The id of the action' }),
        data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        groupCategoryId: z
          .uuid()
          .meta({
            description: 'Group category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
      }),
    )
    .output(
      z.object({
        action: z.literal('GetGroupCategoryDetails').meta({ description: 'The id of the action' }),
        data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        groupCategoryId: z
          .uuid()
          .meta({
            description: 'Group category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        description: z
          .string()
          .meta({
            description: 'Group category description',
            examples: ['Nodes by hardware provider'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the group category', examples: ['Hardware groups'] }),
        parent: z
          .uuid()
          .meta({
            description: 'The parent category of the groups',
            examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
          }),
      }),
    )
    .output(
      z.object({
        action: z.literal('UpdateGroupCategory').meta({ description: 'The id of the action' }),
        data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        groupCategoryId: z
          .uuid()
          .meta({
            description: 'Group category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
      }),
    )
    .output(
      z.object({
        action: z.literal('DeleteGroupCategory').meta({ description: 'The id of the action' }),
        data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('GetGroupTree').meta({ description: 'The id of the action' }),
        data: z
          .object({
            groupCategories: z.object({}).meta({ description: 'Group tree', examples: [null] }),
          })
          .meta({
            examples: [
              {
                categories: [
                  {
                    categories: [],
                    description: 'That category holds all the system and special target',
                    groups: [
                      {
                        description:
                          'All nodes known by Rudder directly connected to the root server',
                        displayName: 'All nodes managed by root policy server',
                        dynamic: true,
                        enabled: true,
                        id: 'hasPolicyServer-root',
                        nodeIds: [
                          'dd404bda-2785-4959-abaa-8f37a0bbd85e',
                          'f6223b0e-e2aa-4d1f-b6d1-74de8ea8e513',
                          'root',
                        ],
                        query: {
                          composition: 'And',
                          select: 'nodeAndPolicyServer',
                          where: [
                            {
                              attribute: 'policyServerId',
                              comparator: 'eq',
                              objectType: 'node',
                              value: 'root',
                            },
                          ],
                        },
                      },
                    ],
                    id: 'SystemGroups',
                    name: 'System groups',
                    parent: 'GroupRoot',
                  },
                  {
                    categories: [],
                    description: '',
                    groups: [
                      {
                        description: '',
                        displayName: 'Linux nodes',
                        dynamic: false,
                        enabled: true,
                        id: '79d83ff9-24d8-4be6-b1f7-cbb1c173f7a5',
                        nodeIds: [],
                        query: {
                          composition: 'And',
                          select: 'node',
                          where: [
                            {
                              attribute: 'OS',
                              comparator: 'eq',
                              objectType: 'node',
                              value: 'Linux',
                            },
                          ],
                        },
                      },
                    ],
                    id: '38dd2107-a73b-45fb-916d-e110312abb87',
                    name: 'production groups',
                    parent: 'GroupRoot',
                  },
                ],
                description:
                  'This is the root category for the groups (both dynamic and static) and group categories',
                groups: [
                  {
                    description: '',
                    displayName: 'Test Clients',
                    dynamic: true,
                    enabled: true,
                    id: 'af208515-c2f2-4577-bbf4-9fffebbe6629',
                    nodeIds: [],
                    query: {
                      composition: 'Or',
                      select: 'node',
                      where: [
                        {
                          attribute: 'nodeHostname',
                          comparator: 'regex',
                          objectType: 'node',
                          value: 'servername.*company.net',
                        },
                        {
                          attribute: 'nodeHostname',
                          comparator: 'regex',
                          objectType: 'node',
                          value: 'lt serverbla.*company.net',
                        },
                      ],
                    },
                  },
                  {
                    description: '',
                    displayName: 'Test Clients',
                    dynamic: true,
                    enabled: true,
                    id: 'd7634b2d-7189-422b-9971-24c29b75da46',
                    nodeIds: [],
                    query: {
                      composition: 'Or',
                      select: 'node',
                      where: [
                        {
                          attribute: 'nodeHostname',
                          comparator: 'regex',
                          objectType: 'node',
                          value: 'servername.*company.net',
                        },
                        {
                          attribute: 'nodeHostname',
                          comparator: 'regex',
                          objectType: 'node',
                          value: 'lt serverbla.*company.net',
                        },
                      ],
                    },
                  },
                ],
                id: 'GroupRoot',
                name: 'Root of the group and group categories',
                parent: 'GroupRoot',
              },
            ],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({ groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('groupDetails').meta({ description: 'The id of the action' }),
        data: z.object({ groups: z.array(GroupSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        category: z
          .uuid()
          .meta({
            description: "Id of the new group's category",
            examples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Group description', examples: ['Documentation for the group'] })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Name of the group', examples: ['Ubuntu 18.04 nodes'] })
          .exactOptional(),
        dynamic: z
          .boolean()
          .default(true)
          .meta({
            description: 'Should the group be dynamically refreshed (if not, it is a static group)',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Enable or disable the group' })
          .exactOptional(),
        query: z
          .object({
            composition: z
              .enum(['and', 'or'])
              .default('and')
              .meta({
                description: 'Boolean operator to use between each  `where` criteria.',
                examples: ['and'],
              })
              .exactOptional(),
            select: z
              .string()
              .default('node')
              .meta({
                description:
                  'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
              })
              .exactOptional(),
            where: z
              .array(
                z.object({
                  attribute: z
                    .string()
                    .meta({ description: 'Attribute to compare', examples: ['OS'] })
                    .exactOptional(),
                  comparator: z
                    .string()
                    .meta({ description: 'Comparator to use', examples: ['eq'] })
                    .exactOptional(),
                  objectType: z
                    .string()
                    .meta({ description: 'Type of the object', examples: ['node'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'Value to compare against', examples: ['Linux'] })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of criteria' })
              .exactOptional(),
          })
          .meta({
            description:
              'The criteria defining the group. If not provided, the group will be empty.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateGroup').meta({ description: 'The id of the action' }),
        data: z.object({ groups: z.array(GroupSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({ groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('deleteGroup').meta({ description: 'The id of the action' }),
        data: z.object({ groups: z.array(GroupSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({ groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('reloadGroup').meta({ description: 'The id of the action' }),
        data: z.object({ groups: z.array(GroupSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('apiGeneralInformations').meta({ description: 'The id of the action' }),
        data: z.object({
          availableVersions: z.array(ApiVersionsSchema),
          documentation: z.string().meta({ description: 'Link to Rudder API description' }),
          endpoints: z.array(ApiEndpointsSchema),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ endpointName: z.string().meta({ examples: ['listAcceptedNodes'] }) }))
    .output(
      z.object({
        action: z.literal('apiInformations').meta({ description: 'The id of the action' }),
        data: z.object({
          documentation: z.string().meta({ description: 'Link to Rudder API description' }),
          endpointName: z
            .string()
            .meta({
              description: 'The endpoint name as key and the endpoint description as value',
            }),
          endpoints: z.array(
            z
              .object({
                httpVerb: z.any().exactOptional(),
                version: ApiVersionSchema.exactOptional(),
              })
              .meta({
                description: 'Supported path and version for that endpoint',
                examples: [
                  '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
                ],
              }),
          ),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ sectionId: z.string().meta({ examples: ['nodes'] }) }))
    .output(
      z.object({
        action: z.literal('apiSubInformations').meta({ description: 'The id of the action' }),
        data: z.object({
          availableVersions: z.array(ApiVersionsSchema),
          documentation: z.string().meta({ description: 'Link to Rudder API description' }),
          endpoints: z.array(ApiEndpointsSchema),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('queueInformation').meta({ description: 'The id of the action' }),
        data: z
          .object({
            queueMaxSize: z.int().meta({ examples: [50] }),
            queueSaturated: z
              .boolean()
              .meta({ description: 'Is the inventory queue full', examples: [false] }),
          })
          .meta({ description: 'Information about the service' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('uploadInventory').meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            examples: [
              "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
            ],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('fileWatcherRestart').meta({ description: 'The id of the action' }),
        data: z.string().meta({ examples: ['Incoming inventory watcher restarted'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('fileWatcherStart').meta({ description: 'The id of the action' }),
        data: z.string().meta({ examples: ['Incoming inventory watcher started'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('fileWatcherStop').meta({ description: 'The id of the action' }),
        data: z.string().meta({ examples: ['Incoming inventory watcher stopped'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ methods: MethodsSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ methods: MethodsSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
        query: z
          .object({
            composition: z
              .enum(['and', 'or'])
              .default('and')
              .meta({
                description: 'Boolean operator to use between each  `where` criteria.',
                examples: ['and'],
              })
              .exactOptional(),
            select: z
              .string()
              .default('node')
              .meta({
                description:
                  'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
              })
              .exactOptional(),
            where: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    attribute: z
                      .string()
                      .meta({ description: 'Attribute to compare', examples: ['OS'] })
                      .exactOptional(),
                    comparator: z
                      .string()
                      .meta({ description: 'Comparator to use', examples: ['eq'] })
                      .exactOptional(),
                    objectType: z
                      .string()
                      .meta({ description: 'Type of the object', examples: ['node'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ description: 'Value to compare against', examples: ['Linux'] })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({ description: 'List of criteria' })
              .exactOptional(),
          })
          .exactOptional(),
        where: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                attribute: z
                  .string()
                  .meta({ description: 'Attribute to compare', examples: ['OS'] })
                  .exactOptional(),
                comparator: z
                  .string()
                  .meta({ description: 'Comparator to use', examples: ['eq'] })
                  .exactOptional(),
                objectType: z
                  .string()
                  .meta({ description: 'Type of the object', examples: ['node'] })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ description: 'Value to compare against', examples: ['Linux'] })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of criteria' })
          .exactOptional(),
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({ examples: ['and'] })
          .exactOptional(),
        select: z.string().default('node').exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('listAcceptedNodes').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the nodes' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('createNode').meta({ description: 'The id of the action' }),
        data: z.object({
          created: z.array(
            z
              .string()
              .meta({
                description: 'created nodes ID',
                examples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
              }),
          ),
          failed: z.array(z.string().meta({ description: 'failed nodes ID' })),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('applyPolicyAllNodes').meta({ description: 'The id of the action' }),
        data: z.array(
          z.object({
            hostname: z
              .string()
              .meta({ description: 'Node hostname', examples: ['node.example.com'] })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'Rudder id of the node',
                examples: ['249e14ac-2418-457c-a27d-1650907b13c7'],
              })
              .exactOptional(),
            result: z
              .string()
              .meta({ description: 'Result or policy application trigger', examples: ['Started'] })
              .exactOptional(),
          }),
        ),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
        query: z
          .object({
            composition: z
              .enum(['and', 'or'])
              .default('and')
              .meta({
                description: 'Boolean operator to use between each  `where` criteria.',
                examples: ['and'],
              })
              .exactOptional(),
            select: z
              .string()
              .default('node')
              .meta({
                description:
                  'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
              })
              .exactOptional(),
            where: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    attribute: z
                      .string()
                      .meta({ description: 'Attribute to compare', examples: ['OS'] })
                      .exactOptional(),
                    comparator: z
                      .string()
                      .meta({ description: 'Comparator to use', examples: ['eq'] })
                      .exactOptional(),
                    objectType: z
                      .string()
                      .meta({ description: 'Type of the object', examples: ['node'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ description: 'Value to compare against', examples: ['Linux'] })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({ description: 'List of criteria' })
              .exactOptional(),
          })
          .exactOptional(),
        where: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                attribute: z
                  .string()
                  .meta({ description: 'Attribute to compare', examples: ['OS'] })
                  .exactOptional(),
                comparator: z
                  .string()
                  .meta({ description: 'Comparator to use', examples: ['eq'] })
                  .exactOptional(),
                objectType: z
                  .string()
                  .meta({ description: 'Type of the object', examples: ['node'] })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ description: 'Value to compare against', examples: ['Linux'] })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of criteria' })
          .exactOptional(),
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({ examples: ['and'] })
          .exactOptional(),
        select: z.string().default('node').exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('listPendingNodes').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the nodes' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        status: z
          .enum(['accepted', 'refused'])
          .meta({ description: 'New status of the pending node', examples: ['accepted'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('changePendingNodeStatus').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the node' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        ids: z
          .string()
          .default('default')
          .meta({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('getNodesStatus').meta({ description: 'The id of the action' }),
        data: z
          .object({
            nodes: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'Unique id of the node',
                      examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
                    }),
                  status: z
                    .enum(['pending', 'accepted', 'deleted', 'unknown'])
                    .meta({ description: 'Status of the node' }),
                }),
              )
              .meta({ description: 'List of nodeId and associated status' }),
          })
          .meta({ description: 'List of nodeId and associated status' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('nodeDetails').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the node' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        agentKey: AgentKeySchema.exactOptional(),
        policyMode: z
          .enum(['audit', 'enforce', 'default'])
          .meta({
            description:
              'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
            examples: ['audit'],
          })
          .exactOptional(),
        properties: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Property name', examples: ['datacenter'] }),
              value: z
                .any()
                .meta({
                  description: 'Property value (can be a string or JSON object)',
                  examples: ['AMS2'],
                }),
            }),
          )
          .exactOptional(),
        state: z
          .enum(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol'])
          .meta({
            description:
              'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
            examples: ['enabled'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateNode').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the node' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        mode: z
          .enum(['move', 'erase'])
          .default('move')
          .meta({ examples: ['move'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('deleteNode').meta({ description: 'The id of the action' }),
        data: z
          .object({ nodes: z.array(NodeFullSchema) })
          .meta({ description: 'Information about the node' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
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
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z
          .literal('ReloadAllDatasourcesOneNode')
          .meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            examples: [
              "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
            ],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        datasourceId: z.string().meta({ examples: ['test-data-source'] }),
      }),
    )
    .output(
      z.object({
        action: z
          .literal('ReloadOneDatasourceOneNode')
          .meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            examples: [
              "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
            ],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('nodeInheritedProperties').meta({ description: 'The id of the action' }),
        data: z
          .array(NodeInheritedPropertiesSchema)
          .meta({ description: 'Information about the node inherited properties' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listParameters').meta({ description: 'The id of the action' }),
        data: z
          .object({ parameters: z.array(ParameterSchema) })
          .meta({ description: 'Parameters' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('createParameter').meta({ description: 'The id of the action' }),
        data: z
          .object({ parameters: z.array(ParameterSchema) })
          .meta({ description: 'Parameters' }),
        id: z
          .string()
          .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }))
    .output(
      z.object({
        action: z.literal('parameterDetails').meta({ description: 'The id of the action' }),
        data: z
          .object({ parameters: z.array(ParameterSchema) })
          .meta({ description: 'Parameters' }),
        id: z
          .string()
          .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }))
    .output(
      z.object({
        action: z.literal('updateParameter').meta({ description: 'The id of the action' }),
        data: z
          .object({ parameters: z.array(ParameterSchema) })
          .meta({ description: 'Parameters' }),
        id: z
          .string()
          .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }))
    .output(
      z.object({
        action: z.literal('deleteParameter').meta({ description: 'The id of the action' }),
        data: z
          .object({ parameters: z.array(ParameterSchema) })
          .meta({ description: 'Parameters' }),
        id: z
          .string()
          .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listRules').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(RuleSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('createRule').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(RuleSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('CreateRuleCategory').meta({ description: 'The id of the action' }),
        data: z.object({ ruleCategories: z.array(RuleCategorySchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        ruleCategoryId: z
          .uuid()
          .meta({
            description: 'Rule category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
      }),
    )
    .output(
      z.object({
        action: z.literal('GetRuleCategoryDetails').meta({ description: 'The id of the action' }),
        data: z.object({ rulesCategories: z.array(RuleCategorySchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        ruleCategoryId: z
          .uuid()
          .meta({
            description: 'Rule category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        description: z
          .string()
          .meta({
            description: 'Rules category description',
            examples: ['Baseline applying CIS guidelines'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the rule category', examples: ['Security policies'] }),
        parent: z
          .uuid()
          .meta({
            description: 'The parent category of the rules',
            examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
          }),
      }),
    )
    .output(
      z.object({
        action: z.literal('UpdateRuleCategory').meta({ description: 'The id of the action' }),
        data: z.object({ ruleCategories: z.array(RuleCategorySchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        ruleCategoryId: z
          .uuid()
          .meta({
            description: 'Rule category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
      }),
    )
    .output(
      z.object({
        action: z.literal('DeleteRuleCategory').meta({ description: 'The id of the action' }),
        data: z.object({ groupCategories: z.array(RuleCategorySchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('GetRuleTree').meta({ description: 'The id of the action' }),
        data: z
          .object({
            ruleCategories: z.object({}).meta({ description: 'Rule tree', examples: [null] }),
          })
          .meta({
            examples: [
              {
                categories: [
                  {
                    categories: [
                      {
                        categories: [],
                        description: '',
                        id: 'f45ec2fd-69f4-4669-9c22-1af3abe2a107',
                        name: 'Specific dev category',
                        parent: '4306143d-eabf-4478-b7b1-1616f4aa02b5',
                        rules: [
                          {
                            directives: [],
                            displayName: 'my specific Rule',
                            enabled: true,
                            id: 'b7fda4e7-3616-4e99-89b0-8ffadaf6b0f0',
                            longDescription: '',
                            shortDescription: '',
                            system: false,
                            targets: [],
                          },
                        ],
                      },
                    ],
                    description: '',
                    id: '4306143d-eabf-4478-b7b1-1616f4aa02b5',
                    name: 'Dev category',
                    parent: 'rootRuleCategory',
                    rules: [
                      {
                        directives: [],
                        displayName: 'dev Rule',
                        enabled: true,
                        id: 'f2aa50a9-961c-4cce-a266-380cffcdce32',
                        longDescription: '',
                        shortDescription: '',
                        system: false,
                        targets: [],
                      },
                    ],
                  },
                ],
                description: 'This is the main category of Rules',
                id: 'rootRuleCategory',
                name: 'Rules',
                parent: 'rootRuleCategory',
                rules: [
                  {
                    directives: [],
                    displayName: 'Global security policy',
                    enabled: true,
                    id: '43cde273-5bb0-466f-8850-7d3fdde03253',
                    longDescription: '',
                    shortDescription: '',
                    system: false,
                    targets: [],
                  },
                  {
                    directives: ['bff45fe2-8233-4d28-96aa-78b0390b548b'],
                    displayName: 'Global configuration for all nodes',
                    enabled: false,
                    id: '32377fd7-02fd-43d0-aab7-28460a91347b',
                    longDescription:
                      'This Rule was created automatically when Rudder was installed. It can be used to target Directives to all nodes (including the Rudder root server itself), or deleted if you would rather create your own set of Rules (it will never be created again).',
                    shortDescription: '',
                    system: false,
                    targets: [
                      {
                        exclude: { or: [] },
                        include: {
                          or: [
                            'special:all',
                            'special:all_exceptPolicyServers',
                            'special:all_policyServers',
                          ],
                        },
                      },
                    ],
                  },
                ],
              },
            ],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({ ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('ruleDetails').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(RuleSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        category: z
          .uuid()
          .meta({
            description: 'The parent category id.',
            examples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'],
          })
          .exactOptional(),
        directives: z
          .array(z.string().meta({ description: 'Directive id' }))
          .meta({ description: 'Directives linked to the rule' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Rule name', examples: ['Security policy'] })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Is the rule enabled', examples: [true] })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ description: 'Rule id', examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'] })
          .exactOptional(),
        longDescription: z
          .string()
          .meta({
            description: 'Rule documentation',
            examples: ['This rules should be applied to all Linux nodes required basic hardening'],
          })
          .exactOptional(),
        shortDescription: z
          .string()
          .meta({
            description: 'One line rule description',
            examples: ['Baseline applying CIS guidelines'],
          })
          .exactOptional(),
        system: z
          .boolean()
          .meta({ description: 'If true it is an internal Rudder rule', examples: [false] })
          .exactOptional(),
        tags: z
          .array(
            z
              .object({
                name: z
                  .string()
                  .meta({ description: 'Value of the `name` key', examples: ['value'] })
                  .exactOptional(),
              })
              .meta({ examples: [{ customer: 'MyCompany' }] }),
          )
          .exactOptional(),
        targets: RuleTargetsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateRule').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(RuleWithCategorySchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({ ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('deleteRule').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(RuleSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('demoteToNode').meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            description: 'Success or error message',
            examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('promoteToRelay').meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            description: 'Success or error message',
            examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getAllSecrets').meta({ description: 'The id of the action' }),
        data: z.object({
          secrets: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'The description of the secret to identify it more easily',
                    examples: ['Password of my super secret user account'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the secret used as a reference on the value',
                    examples: ['secret-password'],
                  }),
              }),
            )
            .meta({ description: 'List of API version and status' }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('updateSecret').meta({ description: 'The id of the action' }),
        data: z.object({
          secrets: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'The description of the secret to identify it more easily',
                    examples: ['Password of my super secret user account'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the secret used as a reference on the value',
                    examples: ['secret-password'],
                  }),
              }),
            )
            .meta({ description: 'List of API version and status' }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('addSecret').meta({ description: 'The id of the action' }),
        data: z.object({
          secrets: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'The description of the secret to identify it more easily',
                    examples: ['Password of my super secret user account'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the secret used as a reference on the value',
                    examples: ['secret-password'],
                  }),
              }),
            )
            .meta({ description: 'List of API version and status' }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        action: z.literal('getSecret').meta({ description: 'The id of the action' }),
        data: z.object({
          secrets: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'The description of the secret to identify it more easily',
                    examples: ['Password of my super secret user account'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the secret used as a reference on the value',
                    examples: ['secret-password'],
                  }),
              }),
            )
            .meta({ description: 'List of API version and status' }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        action: z.literal('deleteSecret').meta({ description: 'The id of the action' }),
        data: z.object({
          secrets: z
            .array(
              z.object({
                description: z
                  .string()
                  .meta({
                    description: 'The description of the secret to identify it more easily',
                    examples: ['Password of my super secret user account'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the secret used as a reference on the value',
                    examples: ['secret-password'],
                  }),
              }),
            )
            .meta({ description: 'List of API version and status' }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getAllSettings').meta({ description: 'The id of the action' }),
        data: z
          .object({
            settings: z.object({
              allowed_networks: z
                .array(
                  z.object({
                    allowed_networks: z
                      .array(
                        z
                          .string()
                          .meta({
                            description:
                              'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                            examples: ['192.168.40.0/24'],
                          }),
                      )
                      .meta({ description: 'List of allowed networks' })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Rudder id of the policy server', examples: ['root'] })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description: 'List of allowed networks for each policy server (root and relays)',
                })
                .exactOptional(),
              change_message_prompt: z
                .string()
                .meta({
                  description: 'Explanation to display',
                  examples: ['Please provide a reason for this change'],
                })
                .exactOptional(),
              display_recent_changes_graphs: z
                .boolean()
                .meta({ description: 'Display changes graphs', examples: [true] })
                .exactOptional(),
              enable_change_message: z
                .boolean()
                .meta({ description: 'Enable change audit logs', examples: [true] })
                .exactOptional(),
              enable_change_request: z
                .boolean()
                .meta({ description: 'Enable Change Requests', examples: [false] })
                .exactOptional(),
              enable_javascript_directives: z
                .string()
                .meta({
                  description: 'Enable script evaluation in Directives',
                  examples: ['enabled'],
                })
                .exactOptional(),
              enable_self_deployment: z
                .boolean()
                .meta({ description: 'Allow self deployment', examples: [true] })
                .exactOptional(),
              enable_self_validation: z
                .boolean()
                .meta({ description: 'Allow self validation', examples: [true] })
                .exactOptional(),
              first_run_hour: z
                .int()
                .meta({ description: 'First agent run time - hour', examples: [0] })
                .exactOptional(),
              first_run_minute: z
                .int()
                .meta({ description: 'First agent run time - minute', examples: [0] })
                .exactOptional(),
              global_policy_mode: z
                .enum(['enforce', 'audit'])
                .meta({
                  description: 'Define the default setting for global policy mode',
                  examples: ['enforce'],
                })
                .exactOptional(),
              global_policy_mode_overridable: z
                .boolean()
                .meta({ description: 'Allow overrides on this default setting', examples: [true] })
                .exactOptional(),
              heartbeat_frequency: z
                .int()
                .meta({
                  description:
                    'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
                  examples: [10],
                })
                .exactOptional(),
              mandatory_change_message: z
                .boolean()
                .meta({ description: 'Make message mandatory', examples: [false] })
                .exactOptional(),
              modified_file_ttl: z
                .int()
                .meta({ description: 'Number of days to retain modified files', examples: [7] })
                .exactOptional(),
              node_accept_duplicated_hostname: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Allow acceptation of a pending node when another one with the same hostname is already accepted',
                  examples: [false],
                })
                .exactOptional(),
              node_onaccept_default_policyMode: z
                .enum(['default', 'enforce', 'audit'])
                .meta({
                  description: 'Default policy mode for accepted node',
                  examples: ['default'],
                })
                .exactOptional(),
              node_onaccept_default_state: z
                .enum(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol'])
                .meta({
                  description: 'Set default state for node when they are accepted within Rudder',
                  examples: ['enabled'],
                })
                .exactOptional(),
              output_file_ttl: z
                .int()
                .meta({ description: 'Number of days to retain agent output files', examples: [7] })
                .exactOptional(),
              relay_server_synchronization_method: z
                .enum(['classic', 'rsync', 'disabled'])
                .meta({
                  description:
                    'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
                  examples: ['classic'],
                })
                .exactOptional(),
              relay_server_synchronize_policies: z
                .boolean()
                .meta({
                  description:
                    "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
                  examples: [true],
                })
                .exactOptional(),
              relay_server_synchronize_shared_files: z
                .boolean()
                .meta({
                  description:
                    "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
                })
                .exactOptional(),
              reporting_mode: z
                .enum(['full-compliance', 'changes-only', 'reports-disabled'])
                .meta({ description: 'Compliance reporting mode', examples: ['full-compliance'] })
                .exactOptional(),
              require_time_synchronization: z
                .boolean()
                .meta({
                  description: 'Require time synchronization between nodes and policy server',
                  examples: [true],
                })
                .exactOptional(),
              rudder_compute_changes: z
                .boolean()
                .default(true)
                .meta({ description: 'Compute list of changes (repaired reports) per rule' })
                .exactOptional(),
              rudder_compute_dyngroups_max_parallelism: z
                .string()
                .default('1')
                .meta({
                  description:
                    'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                })
                .exactOptional(),
              rudder_generation_compute_dyngroups: z
                .boolean()
                .default(true)
                .meta({
                  description: 'Recompute all dynamic groups at the start of policy generation',
                })
                .exactOptional(),
              rudder_generation_continue_on_error: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Policy generation continues on error during NodeConfiguration evaluation',
                })
                .exactOptional(),
              rudder_generation_delay: z
                .string()
                .default('0 seconds')
                .meta({
                  description:
                    'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
                })
                .exactOptional(),
              rudder_generation_js_timeout: z
                .int()
                .default(30)
                .meta({
                  description:
                    'Policy generation JS evaluation of directive parameter timeout in seconds',
                })
                .exactOptional(),
              rudder_generation_max_parallelism: z
                .string()
                .default('x0.5')
                .meta({
                  description:
                    'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                })
                .exactOptional(),
              rudder_generation_policy: z
                .string()
                .default('all')
                .meta({
                  description:
                    "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
                })
                .exactOptional(),
              rudder_report_protocol_default: z
                .enum(['HTTPS', 'SYSLOG'])
                .meta({ description: 'Default reporting protocol used', examples: ['HTTPS'] })
                .exactOptional(),
              rudder_save_db_compliance_details: z
                .boolean()
                .default(false)
                .meta({ description: 'Store all compliance details in database' })
                .exactOptional(),
              rudder_save_db_compliance_levels: z
                .boolean()
                .default(true)
                .meta({ description: 'Store all compliance levels in database' })
                .exactOptional(),
              rudder_verify_certificates: z
                .boolean()
                .default(false)
                .meta({ description: 'Enforce certificate validation in all HTTPS calls' })
                .exactOptional(),
              run_frequency: z
                .int()
                .meta({
                  description: 'Agent run schedule - time between agent runs (in minutes)',
                  examples: [5],
                })
                .exactOptional(),
              send_metrics: z
                .string()
                .meta({ description: 'Send anonymous usage statistics', examples: ['not defined'] })
                .exactOptional(),
              splay_time: z
                .int()
                .meta({
                  description: 'Maximum delay after scheduled run time (random interval)',
                  examples: [5],
                })
                .exactOptional(),
              unexpected_unbound_var_values: z
                .boolean()
                .default(true)
                .meta({
                  description:
                    'Allows multiple reports for configuration based on a multivalued variable',
                })
                .exactOptional(),
            }),
          })
          .meta({ description: 'Information about the setting' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('getAllowedNetworks').meta({ description: 'The id of the action' }),
        data: z
          .object({
            settings: z.object({
              allowed_networks: z
                .array(z.any())
                .meta({
                  description: 'Array of allowed networks',
                  examples: [['162.168.1.0/24', '192.168.2.0/24']],
                }),
            }),
          })
          .meta({ description: 'Information about the allowed_networks settings' }),
        id: z.string().meta({ description: 'Target policy server ID', examples: ['root'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        value: z
          .object({})
          .meta({ description: 'New value of the allowed networks', examples: ['enforce'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('modifyAllowedNetworks').meta({ description: 'The id of the action' }),
        data: z
          .looseObject({
            allowed_networks: z
              .array(z.any())
              .meta({
                description: 'Array of allowed networks',
                examples: [['162.168.1.0/24', '192.168.2.0/24']],
              })
              .exactOptional(),
          })
          .refine((val) => ['settings'].every((key) => key in val))
          .meta({ description: 'Information about the allowed_networks settings' }),
        id: z.string().meta({ description: 'The id of the modified node' }).exactOptional(),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        allowed_networks: z
          .object({
            add: z
              .array(z.any())
              .meta({
                description: 'List of networks to add to existing allowed networks for that server',
                examples: [['192.168.2.0/24', '192.168.0.0/16']],
              })
              .exactOptional(),
            delete: z
              .array(z.any())
              .meta({
                description:
                  'List of networks to remove from existing allowed networks for that server',
                examples: [['162.168.1.0/24']],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('modifySetting').meta({ description: 'The id of the action' }),
        data: z
          .looseObject({
            allowed_networks: z
              .array(z.any())
              .meta({
                description: 'Array of allowed networks',
                examples: [['192.168.2.0/24', '192.168.0.0/16']],
              })
              .exactOptional(),
          })
          .refine((val) => ['settings'].every((key) => key in val))
          .meta({ description: 'Information about the allowed_networks settings' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ settingId: z.string().meta({ examples: ['global_policy_mode'] }) }))
    .output(
      z.object({
        action: z.literal('getSetting').meta({ description: 'The id of the action' }),
        data: z
          .looseObject({
            settingId: z
              .string()
              .meta({ description: 'Id and value of the property', examples: ['value'] })
              .exactOptional(),
          })
          .refine((val) => ['settings'].every((key) => key in val))
          .meta({ description: 'Information about the setting' }),
        id: z.string().meta({ description: 'Id of the setting', examples: ['global_policy_mode'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        settingId: z.string().meta({ examples: ['global_policy_mode'] }),
        value: z
          .string()
          .meta({ description: 'New value of the setting', examples: ['enforce'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('modifySetting').meta({ description: 'The id of the action' }),
        data: z
          .looseObject({
            settingId: z
              .string()
              .meta({ description: 'Id and value of the property', examples: ['value'] })
              .exactOptional(),
          })
          .refine((val) => ['settings'].every((key) => key in val))
          .meta({ description: 'Information about the setting' }),
        id: z.string().meta({ description: 'Id of the setting', examples: ['global_policy_mode'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
      }),
    )
    .output(
      z.object({
        action: z
          .enum([
            'archiveFull',
            'archiveGroups',
            'archiveRules',
            'archiveDirectives',
            'archiveParameters',
          ])
          .meta({ description: 'The kind of the archive', examples: ['archiveFull'] }),
        data: z.object({
          full: z.array(
            z.object({
              commiter: z.string().meta({ examples: ['Rudder system account'] }),
              gitCommit: z
                .string()
                .meta({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
              id: z.string().meta({ examples: ['2019-09-17_16-06-15.255'] }),
            }),
          ),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
      }),
    )
    .output(
      z.object({
        action: z
          .enum([
            'archiveFull',
            'archiveGroups',
            'archiveRules',
            'archiveDirectives',
            'archiveParameters',
          ])
          .meta({ description: 'The kind of the archive', examples: ['archiveFull'] }),
        data: z.object({
          full: z.object({
            commiter: z.string().meta({ examples: ['Rudder system account'] }),
            gitCommit: z.string().meta({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
            id: z.string().meta({ examples: ['2019-09-17_16-06-15.255'] }),
          }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
        archiveRestoreKind: z
          .enum(['latestArchive', 'latestCommit', 'archive ID'])
          .meta({
            description:
              'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
            examples: ['latestCommit'],
          }),
      }),
    )
    .output(
      z.object({
        action: z
          .enum([
            'restoreFullLatestArchive',
            'restoreGroupLatestArchive',
            'restoreRulesLatestArchive',
            'restoreDirectivesLatestArchive',
            'restoreParametersLatestArchive',
            'restoreFullLatestCommit',
            'restoreGroupLatestCommit',
            'restoreRulesLatestCommit',
            'restoreDirectivesLatestCommit',
            'restoreParametersLatestCommit',
            'archiveFullDateRestore',
            'archiveGroupDateRestore',
            'archiveRulesDateRestore',
            'archiveDirectivesDateRestore',
            'archiveParametersDateRestore',
          ])
          .meta({
            description: 'The kind of the archive',
            examples: ['archirestoreFullLatestCommitveFull'],
          }),
        data: z.object({
          directive: z
            .string()
            .meta({ examples: ['Started'] })
            .exactOptional(),
          full: z
            .string()
            .meta({ examples: ['Started'] })
            .exactOptional(),
          groups: z
            .string()
            .meta({ examples: ['Started'] })
            .exactOptional(),
          parameters: z
            .string()
            .meta({ examples: ['Started'] })
            .exactOptional(),
          rules: z
            .string()
            .meta({ examples: ['Started'] })
            .exactOptional(),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
        commitId: z.string(),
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
      z.object({
        action: z.literal('getHealthcheckResult').meta({ description: 'The id of the action' }),
        data: z.array(CheckSchema),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getSystemInfo').meta({ description: 'The id of the action' }),
        data: z
          .object({
            rudder: z.object({
              'build-time': z.iso.date().meta({ examples: ['2019-03-25T10:11:23Z'] }),
              'full-version': z.string().meta({ examples: ['6.0.4'] }),
              'major-version': z.string().meta({ examples: ['6.0'] }),
            }),
          })
          .meta({ description: 'Information about the service' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('purgeSoftware').meta({ description: 'The id of the action' }),
        data: z.array(z.string().meta({ description: 'a success message.' })),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('regeneratePolicies').meta({ description: 'The id of the action' }),
        data: z.object({ policies: z.literal('Started') }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('reloadAll').meta({ description: 'The id of the action' }),
        data: z.object({ groups: z.literal('Started'), techniques: z.literal('Started') }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('reloadGroups').meta({ description: 'The id of the action' }),
        data: z.object({ groups: z.literal('Started') }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('reloadTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: z.literal('Started') }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getStatus').meta({ description: 'The id of the action' }),
        data: z
          .object({ global: z.literal('OK').exactOptional() })
          .meta({ description: 'Status of the service' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('updatePolicies').meta({ description: 'The id of the action' }),
        data: z.object({ policies: z.literal('Started') }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: TechniquesSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: z.object({ technique: EditorTechniqueSchema }) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniqueCategories: CategoriesTreeSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: TechniquesSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: TechniquesVersionsSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({
          techniques: z.array(z.object({ JREditorTechnique: EditorTechniqueSchema })),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniquesDirectives').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({
          techniques: z.array(z.object({ JREditorTechnique: EditorTechniqueSchema })),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: z.object({ technique: EditorTechniqueSchema }) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z
          .looseObject({
            techniques: z
              .object({
                id: z.string().meta({ description: 'Deleted technique ID', examples: ['foo'] }),
                version: z
                  .string()
                  .meta({ description: 'Deleted technique version', examples: [1] }),
              })
              .exactOptional(),
          })
          .refine((val) => ['resources'].every((key) => key in val)),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniqueDirectives').meta({ description: 'The id of the action' }),
        data: z.object({ directives: z.array(DirectiveSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ resources: TechniquesResourcesSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: TechniquesRevisionsSchema }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('addUser').meta({ description: 'The id of the action' }),
        data: z.object({
          addedUser: z.object({
            password: z
              .string()
              .meta({
                description:
                  'this password will be hashed for you if the `isPreHashed` is set on false',
                examples: ['passwdWillBeStoredHashed'],
              })
              .exactOptional(),
            role: z
              .array(z.string().meta({ examples: ['user'] }))
              .meta({ description: "defined user's permissions" })
              .exactOptional(),
            username: z
              .string()
              .meta({ examples: ['John Doe'] })
              .exactOptional(),
          }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getRole').meta({ description: 'The id of the action' }),
        data: z.array(
          z.object({
            id: z
              .enum(['inventory', 'compliance', 'administrator', 'etc'])
              .meta({ description: 'Name of the role' }),
            rights: z
              .array(z.enum(['node_read', 'userAccount_all']))
              .meta({ description: "Role's rights" }),
          }),
        ),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        username: z.string().meta({ examples: ['JaneDoe'] }),
        isPreHahed: z
          .union([z.literal(false), z.literal(true)])
          .meta({
            description:
              'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'this password will be hashed for you if the `isPreHashed` is set on false',
            examples: ['passwdWillBeStoredHashed'],
          })
          .exactOptional(),
        role: z
          .array(z.string().meta({ examples: ['user'] }))
          .meta({ description: "Defined user's permissions" })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateUser').meta({ description: 'The id of the action' }),
        data: z.object({
          updatedUser: z.object({
            password: z.string().meta({ description: 'New password given', examples: ['Titi'] }),
            role: z
              .array(z.string().meta({ examples: ['user'] }))
              .meta({ description: "defined user's permissions" }),
            username: z.string().meta({ description: 'New Username', examples: ['Titi'] }),
          }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('getUserInfo').meta({ description: 'The id of the action' }),
        data: z.object({
          digest: z.enum(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
          users: z.array(UsersSchema),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('reloadUserConf').meta({ description: 'The id of the action' }),
        data: z.object({ reload: z.object({ status: z.string().meta({ examples: ['Done'] }) }) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) }))
    .output(
      z.object({
        action: z.literal('deleteUser').meta({ description: 'The id of the action' }),
        data: z.object({
          deletedUser: z.object({
            username: z
              .string()
              .meta({ description: 'Username of the deleted user', examples: ['Toto'] }),
          }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        action: z.literal('listUsers').meta({ description: 'The id of the action' }),
        data: z.array(ValidatedUserSchema),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
      z.object({
        validatedUsers: z
          .array(z.string().meta({ examples: ['John Do'] }))
          .meta({ description: 'list of user to put in validated list' }),
      }),
    )
    .output(
      z.object({
        action: z.literal('addUser').meta({ description: 'The id of the action' }),
        data: ValidatedUserSchema,
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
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
    .input(z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) }))
    .output(
      z.object({
        action: z.literal('listUsers').meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({ description: 'the user removed from validated list', examples: ['John Do'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    ),
}
