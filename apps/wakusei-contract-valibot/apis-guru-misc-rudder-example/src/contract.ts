import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        action: v.pipe(v.literal('listChangeRequests'), v.description('The id of the action')),
        data: v.object({ rules: v.array(ChangeRequestSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        rules: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        directives: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        techniques: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        groups: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all (default)', 'none', 'directives', 'techniques', 'groups'])),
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
      v.object({
        action: v.pipe(v.literal('import'), v.description('The id of the action')),
        data: v.pipe(
          v.partial(v.object({ archiveImported: v.boolean() })),
          v.description('Details about archive import process'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('getBrandingConf'), v.description('The id of the action')),
        data: v.object({ branding: BrandingConfSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('updateBRandingConf'), v.description('The id of the action')),
        data: v.object({ branding: BrandingConfSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('getBrandingConf'), v.description('The id of the action')),
        data: v.object({ branding: BrandingConfSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('changeRequestDetails'), v.description('The id of the action')),
        data: v.object({ rules: v.array(ChangeRequestSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Change request description'))),
        name: v.optional(v.pipe(v.string(), v.description('Change request name'))),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateChangeRequest'), v.description('The id of the action')),
        data: v.object({ rules: v.array(ChangeRequestSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('declineChangeRequest'), v.description('The id of the action')),
        data: v.object({ rules: v.array(ChangeRequestSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['pending deployment', 'deployed']),
            v.description('New status of the change request'),
            v.metadata({ examples: ['deployed'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('acceptChangeRequest'), v.description('The id of the action')),
        data: v.object({ rules: v.array(ChangeRequestSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        precision: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '2',
            ),
            v.metadata({ examples: [0], default: 2 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getGlobalCompliance'), v.description('The id of the action')),
        data: v.object({
          globalCompliance: v.object({
            compliance: v.pipe(
              v.number(),
              v.description('Global compliance level (`-1` when no policies are defined)'),
              v.metadata({ examples: [57] }),
            ),
            complianceDetails: v.optional(
              v.partial(
                v.object({
                  error: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [1.32] }),
                  ),
                  noReport: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [36.18] }),
                  ),
                  successAlreadyOK: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [48.68] }),
                  ),
                  successNotApplicable: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [5.92] }),
                  ),
                  successRepaired: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedMissingComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                }),
              ),
            ),
          }),
        }),
        result: v.pipe(
          v.picklist(['success', 'error']),
          v.description('Result of the request'),
          v.metadata({ examples: ['success'] }),
        ),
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
      v.object({
        level: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ examples: [4], default: 10 }),
          ),
        ),
        precision: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '2',
            ),
            v.metadata({ examples: [0], default: 2 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getNodesCompliance'), v.description('The id of the action')),
        data: v.object({
          nodes: v.array(
            v.object({
              compliance: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Rule compliance level'),
                v.metadata({ examples: [57.43] }),
              ),
              complianceDetails: v.partial(
                v.object({
                  error: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [1.32] }),
                  ),
                  noReport: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [36.18] }),
                  ),
                  successAlreadyOK: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [48.68] }),
                  ),
                  successNotApplicable: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [5.92] }),
                  ),
                  successRepaired: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedMissingComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                }),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('id of the node'),
                v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
              ),
              mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: v.pipe(
          v.picklist(['success', 'error']),
          v.description('Result of the request'),
          v.metadata({ examples: ['success'] }),
        ),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        level: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ examples: [4], default: 10 }),
          ),
        ),
        precision: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '2',
            ),
            v.metadata({ examples: [0], default: 2 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getNodeCompliance'), v.description('The id of the action')),
        data: v.object({
          nodes: v.array(
            v.object({
              compliance: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Rule compliance level'),
                v.metadata({ examples: [57.43] }),
              ),
              complianceDetails: v.partial(
                v.object({
                  error: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [1.32] }),
                  ),
                  noReport: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [36.18] }),
                  ),
                  successAlreadyOK: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [48.68] }),
                  ),
                  successNotApplicable: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [5.92] }),
                  ),
                  successRepaired: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedMissingComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                }),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('id of the node'),
                v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
              ),
              mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: v.pipe(
          v.picklist(['success', 'error']),
          v.description('Result of the request'),
          v.metadata({ examples: ['success'] }),
        ),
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
      v.object({
        level: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ examples: [4], default: 10 }),
          ),
        ),
        precision: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '2',
            ),
            v.metadata({ examples: [0], default: 2 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getRulesCompliance'), v.description('The id of the action')),
        data: v.object({
          rules: v.array(
            v.object({
              compliance: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Rule compliance level'),
                v.metadata({ examples: [57.43] }),
              ),
              complianceDetails: v.partial(
                v.object({
                  error: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [1.32] }),
                  ),
                  noReport: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [36.18] }),
                  ),
                  successAlreadyOK: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [48.68] }),
                  ),
                  successNotApplicable: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [5.92] }),
                  ),
                  successRepaired: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedMissingComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                }),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('id of the rule'),
                v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
              ),
              mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: v.pipe(
          v.picklist(['success', 'error']),
          v.description('Result of the request'),
          v.metadata({ examples: ['success'] }),
        ),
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
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        level: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ examples: [4], default: 10 }),
          ),
        ),
        precision: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '2',
            ),
            v.metadata({ examples: [0], default: 2 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getRuleCompliance'), v.description('The id of the action')),
        data: v.object({
          rules: v.array(
            v.object({
              compliance: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Rule compliance level'),
                v.metadata({ examples: [57.43] }),
              ),
              complianceDetails: v.partial(
                v.object({
                  error: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [1.32] }),
                  ),
                  noReport: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [36.18] }),
                  ),
                  successAlreadyOK: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [48.68] }),
                  ),
                  successNotApplicable: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [5.92] }),
                  ),
                  successRepaired: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedMissingComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                  unexpectedUnknownComponent: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.metadata({ examples: [2.63] }),
                  ),
                }),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('id of the rule'),
                v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
              ),
              mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: v.pipe(
          v.picklist(['success', 'error']),
          v.description('Result of the request'),
          v.metadata({ examples: ['success'] }),
        ),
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
      v.object({
        action: v.pipe(v.literal('getAllCve'), v.description('The id of the action')),
        data: v.object({ CVEs: v.array(CveDetailsSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('checkCVE'), v.description('The id of the action')),
        data: v.object({ cveChecks: v.array(CveCheckSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(
          v.literal('getCVECheckConfiguration'),
          v.description('The id of the action'),
        ),
        data: v.partial(
          v.object({
            apiKey: v.pipe(
              v.string(),
              v.description('Token used by to contact the API to check CVE'),
            ),
            url: v.pipe(
              v.string(),
              v.description('Url used to check CVE'),
              v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
            ),
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.pipe(
        v.partial(
          v.object({
            apiKey: v.pipe(
              v.string(),
              v.description('Token used by to contact the API to check CVE'),
            ),
            url: v.pipe(
              v.string(),
              v.description('Url used to check CVE'),
              v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
            ),
          }),
        ),
        v.description('CVE check config'),
      ),
    )
    .output(
      v.object({
        action: v.pipe(
          v.literal('updateCVECheckConfiguration'),
          v.description('The id of the action'),
        ),
        data: v.partial(
          v.object({
            apiKey: v.pipe(
              v.string(),
              v.description('Token used by to contact the API to check CVE'),
            ),
            url: v.pipe(
              v.string(),
              v.description('Url used to check CVE'),
              v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
            ),
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('getLastCVECheck'), v.description('The id of the action')),
        data: v.object({ CVEChecks: v.array(CveCheckSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.pipe(
        v.partial(
          v.object({
            cveIds: v.array(
              v.pipe(
                v.string(),
                v.description('CVE id'),
                v.metadata({ examples: ['CVE-2019-5953'] }),
              ),
            ),
          }),
        ),
        v.description('cveList'),
      ),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getCVEList'), v.description('The id of the action')),
        data: v.object({ CVEs: v.array(CveDetailsSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.pipe(
        v.partial(
          v.object({
            url: v.pipe(
              v.string(),
              v.description('Url used to update CVE, will default to one set in config'),
              v.metadata({ examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'] }),
            ),
            years: v.array(
              v.pipe(
                v.string(),
                v.description('Year of the CVE archive to download'),
                v.metadata({ examples: ['2019'] }),
              ),
            ),
          }),
        ),
        v.description('CVE update config'),
      ),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateCVE'), v.description('The id of the action')),
        data: v.object({
          CVEs: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('readCVEfromFS'), v.description('The id of the action')),
        data: v.object({
          CVEs: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('getAllDataSources'), v.description('The id of the action')),
        data: v.object({ datasources: v.array(DatasourceSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('createDataSource'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ datasources: v.array(DatasourceSchema) }),
          v.description('Information about the data sources'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(
          v.literal('ReloadAllDatasourcesAllNodes'),
          v.description('The id of the action'),
        ),
        data: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Data for all nodes, for all configured data sources are going to be updated',
            ],
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.literal('ReloadOneDatasourceAllNodes'),
          v.description('The id of the action'),
        ),
        data: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Data for all nodes, for the 'test-data-source' data source are going to be updated",
            ],
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getDataSource'), v.description('The id of the action')),
        data: v.object({ datasources: v.array(DatasourceSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the goal of the data source to create.'),
            v.metadata({ examples: ['Synchronize example data from the CMDB'] }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable or disable data source.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier of the data source to create.'),
            v.metadata({ examples: ['test-data-source'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The human readable name of the data source to create.'),
            v.metadata({ examples: ['Test data source'] }),
          ),
        ),
        runParameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                onGeneration: v.pipe(
                  v.boolean(),
                  v.description('Trigger a fetch at the beginning of a policy generation'),
                  v.metadata({ examples: [true] }),
                ),
                onNewNode: v.pipe(
                  v.boolean(),
                  v.description('Trigger a fetch when a new node is accepted, for that node'),
                  v.metadata({ examples: [true] }),
                ),
                schedule: v.pipe(
                  v.partial(
                    v.object({
                      type: v.pipe(
                        v.picklist(['scheduled', 'notscheduled']),
                        v.description(
                          '`scheduled` enables periodic update, `notscheduled` disables them',
                        ),
                        v.metadata({ examples: ['scheduled'] }),
                      ),
                    }),
                  ),
                  v.description('Configure if data source should be fetch periodically'),
                ),
              }),
            ),
            v.description(
              'Parameters to configure when the data source is fetched to update node properties.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.literal('HTTP'),
                  v.description('Data source type name'),
                  v.metadata({ examples: ['HTTP'] }),
                ),
                parameters: v.pipe(
                  v.partial(
                    v.object({
                      checkSsl: v.pipe(
                        v.boolean(),
                        v.description(
                          'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                      headers: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.string(),
                                v.description('Name of the header'),
                                v.metadata({ examples: ['X-API-Key'] }),
                              ),
                              value: v.pipe(
                                v.string(),
                                v.description('Value of the header'),
                                v.metadata({ examples: ['05ce8e3d9df6'] }),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Represent HTTP headers for the query. Rudder expansion available.',
                        ),
                      ),
                      path: v.pipe(
                        v.string(),
                        v.description(
                          'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
                        ),
                      ),
                      requestMethod: v.pipe(
                        v.picklist(['GET', 'POST']),
                        v.description('HTTP method to use to contact the URL.'),
                        v.metadata({ examples: ['GET'] }),
                      ),
                      requestMode: v.pipe(
                        v.partial(
                          v.object({
                            name: v.pipe(
                              v.literal('byNode'),
                              v.description('Node by node strategy'),
                              v.metadata({ examples: ['byNode'] }),
                            ),
                          }),
                        ),
                        v.description('Configure the strategy used to query the HTTP data source.'),
                      ),
                      requestTimeout: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Timeout in seconds for each HTTP request'),
                        v.metadata({ examples: [10] }),
                      ),
                      url: v.pipe(
                        v.string(),
                        v.description('URL to contact. Rudder expansion available.'),
                        v.metadata({ examples: ['http://jsonplaceholder.typicode.com/users/1'] }),
                      ),
                    }),
                  ),
                  v.description(
                    'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
                  ),
                ),
              }),
            ),
            v.description('Define and configure data source type.'),
          ),
        ),
        updateTimeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
            ),
            v.metadata({ examples: [30] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateDataSource'), v.description('The id of the action')),
        data: v.object({ datasources: v.array(DatasourceSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('deleteDataSource'), v.description('The id of the action')),
        data: v.object({ datasources: v.array(DatasourceSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listDirectives'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('createDirective'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('directiveDetails'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Human readable name of the directive'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Is the directive enabled'),
            v.metadata({ examples: [true] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Directive id'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        longDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the technique (rendered as markdown)'),
            v.metadata({
              examples: [
                '# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)',
              ],
            }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.object({}),
            v.description('Directive parameters (depends on the source technique)'),
            v.metadata({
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
                                {
                                  var: { name: 'FILE_AND_FOLDER_MANAGEMENT_RECURSIVE', value: '1' },
                                },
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
            }),
          ),
        ),
        policyMode: v.optional(
          v.pipe(
            v.picklist(['enforce', 'audit']),
            v.description('Policy mode of the directive'),
            v.metadata({ examples: ['audit'] }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
            v.description('Directive priority. `0` has highest priority.'),
            v.metadata({ examples: [5] }),
          ),
        ),
        shortDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('One line directive description'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        system: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true it is an internal Rudder directive'),
            v.metadata({ examples: [false] }),
          ),
        ),
        tags: v.optional(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('Value of the `name` key'),
                    v.metadata({ examples: ['value'] }),
                  ),
                }),
              ),
              v.metadata({ examples: [{ customer: 'MyCompany' }] }),
            ),
          ),
        ),
        techniqueName: v.optional(
          v.pipe(
            v.string(),
            v.description('Directive id'),
            v.metadata({ examples: ['userManagement'] }),
          ),
        ),
        techniqueVersion: v.optional(
          v.pipe(v.string(), v.description('Directive id'), v.metadata({ examples: ['8.0'] })),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateDirective'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('deleteDirective'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        directiveId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Human readable name of the directive'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Is the directive enabled'),
            v.metadata({ examples: [true] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Directive id'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        longDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the technique (rendered as markdown)'),
            v.metadata({
              examples: [
                '# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)',
              ],
            }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.object({}),
            v.description('Directive parameters (depends on the source technique)'),
            v.metadata({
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
                                {
                                  var: { name: 'FILE_AND_FOLDER_MANAGEMENT_RECURSIVE', value: '1' },
                                },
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
            }),
          ),
        ),
        policyMode: v.optional(
          v.pipe(
            v.picklist(['enforce', 'audit']),
            v.description('Policy mode of the directive'),
            v.metadata({ examples: ['audit'] }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
            v.description('Directive priority. `0` has highest priority.'),
            v.metadata({ examples: [5] }),
          ),
        ),
        shortDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('One line directive description'),
            v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
          ),
        ),
        system: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true it is an internal Rudder directive'),
            v.metadata({ examples: [false] }),
          ),
        ),
        tags: v.optional(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('Value of the `name` key'),
                    v.metadata({ examples: ['value'] }),
                  ),
                }),
              ),
              v.metadata({ examples: [{ customer: 'MyCompany' }] }),
            ),
          ),
        ),
        techniqueName: v.optional(
          v.pipe(
            v.string(),
            v.description('Directive id'),
            v.metadata({ examples: ['userManagement'] }),
          ),
        ),
        techniqueVersion: v.optional(
          v.pipe(v.string(), v.description('Directive id'), v.metadata({ examples: ['8.0'] })),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('checkDirective'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listGroups'), v.description('The id of the action')),
        data: v.object({ groups: v.array(GroupSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('createGroup'), v.description('The id of the action')),
        data: v.object({ groups: v.array(GroupSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('CreateGroupCategory'), v.description('The id of the action')),
        data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        groupCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Group category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('GetGroupCategoryDetails'), v.description('The id of the action')),
        data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        groupCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Group category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Group category description'),
            v.metadata({ examples: ['Nodes by hardware provider'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the group category'),
          v.metadata({ examples: ['Hardware groups'] }),
        ),
        parent: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The parent category of the groups'),
          v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('UpdateGroupCategory'), v.description('The id of the action')),
        data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        groupCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Group category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('DeleteGroupCategory'), v.description('The id of the action')),
        data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('GetGroupTree'), v.description('The id of the action')),
        data: v.pipe(
          v.object({
            groupCategories: v.pipe(
              v.object({}),
              v.description('Group tree'),
              v.metadata({ examples: [null] }),
            ),
          }),
          v.metadata({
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
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('groupDetails'), v.description('The id of the action')),
        data: v.object({ groups: v.array(GroupSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        category: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description("Id of the new group's category"),
            v.metadata({ examples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Group description'),
            v.metadata({ examples: ['Documentation for the group'] }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the group'),
            v.metadata({ examples: ['Ubuntu 18.04 nodes'] }),
          ),
        ),
        dynamic: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Should the group be dynamically refreshed (if not, it is a static group)',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(v.optional(v.boolean(), true), v.description('Enable or disable the group')),
        ),
        query: v.optional(
          v.pipe(
            v.object({
              composition: v.pipe(
                v.optional(v.picklist(['and', 'or']), 'and'),
                v.description('Boolean operator to use between each  `where` criteria.'),
                v.metadata({ examples: ['and'] }),
              ),
              select: v.pipe(
                v.optional(v.string(), 'node'),
                v.description(
                  'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
                ),
              ),
              where: v.optional(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        attribute: v.pipe(
                          v.string(),
                          v.description('Attribute to compare'),
                          v.metadata({ examples: ['OS'] }),
                        ),
                        comparator: v.pipe(
                          v.string(),
                          v.description('Comparator to use'),
                          v.metadata({ examples: ['eq'] }),
                        ),
                        objectType: v.pipe(
                          v.string(),
                          v.description('Type of the object'),
                          v.metadata({ examples: ['node'] }),
                        ),
                        value: v.pipe(
                          v.string(),
                          v.description('Value to compare against'),
                          v.metadata({ examples: ['Linux'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description('List of criteria'),
                ),
              ),
            }),
            v.description(
              'The criteria defining the group. If not provided, the group will be empty.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateGroup'), v.description('The id of the action')),
        data: v.object({ groups: v.array(GroupSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('deleteGroup'), v.description('The id of the action')),
        data: v.object({ groups: v.array(GroupSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('reloadGroup'), v.description('The id of the action')),
        data: v.object({ groups: v.array(GroupSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('apiGeneralInformations'), v.description('The id of the action')),
        data: v.object({
          availableVersions: v.array(ApiVersionsSchema),
          documentation: v.pipe(v.string(), v.description('Link to Rudder API description')),
          endpoints: v.array(ApiEndpointsSchema),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(
      v.object({
        endpointName: v.pipe(v.string(), v.metadata({ examples: ['listAcceptedNodes'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('apiInformations'), v.description('The id of the action')),
        data: v.object({
          documentation: v.pipe(v.string(), v.description('Link to Rudder API description')),
          endpointName: v.pipe(
            v.string(),
            v.description('The endpoint name as key and the endpoint description as value'),
          ),
          endpoints: v.array(
            v.pipe(
              v.partial(v.object({ httpVerb: v.any(), version: ApiVersionSchema })),
              v.description('Supported path and version for that endpoint'),
              v.metadata({
                examples: [
                  '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
                ],
              }),
            ),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(v.object({ sectionId: v.pipe(v.string(), v.metadata({ examples: ['nodes'] })) }))
    .output(
      v.object({
        action: v.pipe(v.literal('apiSubInformations'), v.description('The id of the action')),
        data: v.object({
          availableVersions: v.array(ApiVersionsSchema),
          documentation: v.pipe(v.string(), v.description('Link to Rudder API description')),
          endpoints: v.array(ApiEndpointsSchema),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('queueInformation'), v.description('The id of the action')),
        data: v.pipe(
          v.object({
            queueMaxSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [50] })),
            queueSaturated: v.pipe(
              v.boolean(),
              v.description('Is the inventory queue full'),
              v.metadata({ examples: [false] }),
            ),
          }),
          v.description('Information about the service'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('uploadInventory'), v.description('The id of the action')),
        data: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
            ],
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('fileWatcherRestart'), v.description('The id of the action')),
        data: v.pipe(
          v.string(),
          v.metadata({ examples: ['Incoming inventory watcher restarted'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('fileWatcherStart'), v.description('The id of the action')),
        data: v.pipe(v.string(), v.metadata({ examples: ['Incoming inventory watcher started'] })),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('fileWatcherStop'), v.description('The id of the action')),
        data: v.pipe(v.string(), v.metadata({ examples: ['Incoming inventory watcher stopped'] })),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ methods: MethodsSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ methods: MethodsSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        include: v.optional(
          v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
        ),
        query: v.optional(
          v.object({
            composition: v.pipe(
              v.optional(v.picklist(['and', 'or']), 'and'),
              v.description('Boolean operator to use between each  `where` criteria.'),
              v.metadata({ examples: ['and'] }),
            ),
            select: v.pipe(
              v.optional(v.string(), 'node'),
              v.description(
                'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
              ),
            ),
            where: v.optional(
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        attribute: v.pipe(
                          v.string(),
                          v.description('Attribute to compare'),
                          v.metadata({ examples: ['OS'] }),
                        ),
                        comparator: v.pipe(
                          v.string(),
                          v.description('Comparator to use'),
                          v.metadata({ examples: ['eq'] }),
                        ),
                        objectType: v.pipe(
                          v.string(),
                          v.description('Type of the object'),
                          v.metadata({ examples: ['node'] }),
                        ),
                        value: v.pipe(
                          v.string(),
                          v.description('Value to compare against'),
                          v.metadata({ examples: ['Linux'] }),
                        ),
                      }),
                    ),
                  ),
                ),
                v.description('List of criteria'),
              ),
            ),
          }),
        ),
        where: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    attribute: v.pipe(
                      v.string(),
                      v.description('Attribute to compare'),
                      v.metadata({ examples: ['OS'] }),
                    ),
                    comparator: v.pipe(
                      v.string(),
                      v.description('Comparator to use'),
                      v.metadata({ examples: ['eq'] }),
                    ),
                    objectType: v.pipe(
                      v.string(),
                      v.description('Type of the object'),
                      v.metadata({ examples: ['node'] }),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description('Value to compare against'),
                      v.metadata({ examples: ['Linux'] }),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of criteria'),
          ),
        ),
        composition: v.optional(
          v.pipe(v.optional(v.picklist(['and', 'or']), 'and'), v.metadata({ examples: ['and'] })),
        ),
        select: v.optional(v.optional(v.string(), 'node')),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listAcceptedNodes'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the nodes'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('createNode'), v.description('The id of the action')),
        data: v.object({
          created: v.array(
            v.pipe(
              v.string(),
              v.description('created nodes ID'),
              v.metadata({ examples: ['378740d3-c4a9-4474-8485-478e7e52db52'] }),
            ),
          ),
          failed: v.array(v.pipe(v.string(), v.description('failed nodes ID'))),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('applyPolicyAllNodes'), v.description('The id of the action')),
        data: v.array(
          v.partial(
            v.object({
              hostname: v.pipe(
                v.string(),
                v.description('Node hostname'),
                v.metadata({ examples: ['node.example.com'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('Rudder id of the node'),
                v.metadata({ examples: ['249e14ac-2418-457c-a27d-1650907b13c7'] }),
              ),
              result: v.pipe(
                v.string(),
                v.description('Result or policy application trigger'),
                v.metadata({ examples: ['Started'] }),
              ),
            }),
          ),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        include: v.optional(
          v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
        ),
        query: v.optional(
          v.object({
            composition: v.pipe(
              v.optional(v.picklist(['and', 'or']), 'and'),
              v.description('Boolean operator to use between each  `where` criteria.'),
              v.metadata({ examples: ['and'] }),
            ),
            select: v.pipe(
              v.optional(v.string(), 'node'),
              v.description(
                'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
              ),
            ),
            where: v.optional(
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        attribute: v.pipe(
                          v.string(),
                          v.description('Attribute to compare'),
                          v.metadata({ examples: ['OS'] }),
                        ),
                        comparator: v.pipe(
                          v.string(),
                          v.description('Comparator to use'),
                          v.metadata({ examples: ['eq'] }),
                        ),
                        objectType: v.pipe(
                          v.string(),
                          v.description('Type of the object'),
                          v.metadata({ examples: ['node'] }),
                        ),
                        value: v.pipe(
                          v.string(),
                          v.description('Value to compare against'),
                          v.metadata({ examples: ['Linux'] }),
                        ),
                      }),
                    ),
                  ),
                ),
                v.description('List of criteria'),
              ),
            ),
          }),
        ),
        where: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    attribute: v.pipe(
                      v.string(),
                      v.description('Attribute to compare'),
                      v.metadata({ examples: ['OS'] }),
                    ),
                    comparator: v.pipe(
                      v.string(),
                      v.description('Comparator to use'),
                      v.metadata({ examples: ['eq'] }),
                    ),
                    objectType: v.pipe(
                      v.string(),
                      v.description('Type of the object'),
                      v.metadata({ examples: ['node'] }),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description('Value to compare against'),
                      v.metadata({ examples: ['Linux'] }),
                    ),
                  }),
                ),
              ),
            ),
            v.description('List of criteria'),
          ),
        ),
        composition: v.optional(
          v.pipe(v.optional(v.picklist(['and', 'or']), 'and'), v.metadata({ examples: ['and'] })),
        ),
        select: v.optional(v.optional(v.string(), 'node')),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listPendingNodes'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the nodes'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['accepted', 'refused']),
            v.description('New status of the pending node'),
            v.metadata({ examples: ['accepted'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('changePendingNodeStatus'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the node'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        ids: v.pipe(
          v.optional(v.string(), 'default'),
          v.metadata({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getNodesStatus'), v.description('The id of the action')),
        data: v.pipe(
          v.object({
            nodes: v.pipe(
              v.array(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('Unique id of the node'),
                    v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
                  ),
                  status: v.pipe(
                    v.picklist(['pending', 'accepted', 'deleted', 'unknown']),
                    v.description('Status of the node'),
                  ),
                }),
              ),
              v.description('List of nodeId and associated status'),
            ),
          }),
          v.description('List of nodeId and associated status'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        include: v.optional(
          v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('nodeDetails'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the node'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        agentKey: v.optional(AgentKeySchema),
        policyMode: v.optional(
          v.pipe(
            v.picklist(['audit', 'enforce', 'default']),
            v.description(
              'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
            ),
            v.metadata({ examples: ['audit'] }),
          ),
        ),
        properties: v.optional(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Property name'),
                v.metadata({ examples: ['datacenter'] }),
              ),
              value: v.pipe(
                v.any(),
                v.description('Property value (can be a string or JSON object)'),
                v.metadata({ examples: ['AMS2'] }),
              ),
            }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol']),
            v.description(
              'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
            ),
            v.metadata({ examples: ['enabled'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateNode'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the node'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        mode: v.optional(
          v.pipe(
            v.optional(v.picklist(['move', 'erase']), 'move'),
            v.metadata({ examples: ['move'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('deleteNode'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ nodes: v.array(NodeFullSchema) }),
          v.description('Information about the node'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.literal('ReloadAllDatasourcesOneNode'),
          v.description('The id of the action'),
        ),
        data: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
            ],
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.literal('ReloadOneDatasourceOneNode'),
          v.description('The id of the action'),
        ),
        data: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
            ],
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('nodeInheritedProperties'), v.description('The id of the action')),
        data: v.pipe(
          v.array(NodeInheritedPropertiesSchema),
          v.description('Information about the node inherited properties'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listParameters'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ parameters: v.array(ParameterSchema) }),
          v.description('Parameters'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('createParameter'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ parameters: v.array(ParameterSchema) }),
          v.description('Parameters'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Id of the parameter'),
          v.metadata({ examples: ['rudder_file_edit_footer'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('parameterDetails'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ parameters: v.array(ParameterSchema) }),
          v.description('Parameters'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Id of the parameter'),
          v.metadata({ examples: ['rudder_file_edit_footer'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateParameter'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ parameters: v.array(ParameterSchema) }),
          v.description('Parameters'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Id of the parameter'),
          v.metadata({ examples: ['rudder_file_edit_footer'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('deleteParameter'), v.description('The id of the action')),
        data: v.pipe(
          v.object({ parameters: v.array(ParameterSchema) }),
          v.description('Parameters'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Id of the parameter'),
          v.metadata({ examples: ['rudder_file_edit_footer'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listRules'), v.description('The id of the action')),
        data: v.object({ rules: v.array(RuleSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('createRule'), v.description('The id of the action')),
        data: v.object({ rules: v.array(RuleSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('CreateRuleCategory'), v.description('The id of the action')),
        data: v.object({ ruleCategories: v.array(RuleCategorySchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        ruleCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Rule category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('GetRuleCategoryDetails'), v.description('The id of the action')),
        data: v.object({ rulesCategories: v.array(RuleCategorySchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        ruleCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Rule category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Rules category description'),
            v.metadata({ examples: ['Baseline applying CIS guidelines'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the rule category'),
          v.metadata({ examples: ['Security policies'] }),
        ),
        parent: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The parent category of the rules'),
          v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('UpdateRuleCategory'), v.description('The id of the action')),
        data: v.object({ ruleCategories: v.array(RuleCategorySchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        ruleCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Rule category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('DeleteRuleCategory'), v.description('The id of the action')),
        data: v.object({ groupCategories: v.array(RuleCategorySchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('GetRuleTree'), v.description('The id of the action')),
        data: v.pipe(
          v.object({
            ruleCategories: v.pipe(
              v.object({}),
              v.description('Rule tree'),
              v.metadata({ examples: [null] }),
            ),
          }),
          v.metadata({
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
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('ruleDetails'), v.description('The id of the action')),
        data: v.object({ rules: v.array(RuleSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        category: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The parent category id.'),
            v.metadata({ examples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'] }),
          ),
        ),
        directives: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.description('Directive id'))),
            v.description('Directives linked to the rule'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Rule name'),
            v.metadata({ examples: ['Security policy'] }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Is the rule enabled'),
            v.metadata({ examples: [true] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Rule id'),
            v.metadata({ examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'] }),
          ),
        ),
        longDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Rule documentation'),
            v.metadata({
              examples: [
                'This rules should be applied to all Linux nodes required basic hardening',
              ],
            }),
          ),
        ),
        shortDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('One line rule description'),
            v.metadata({ examples: ['Baseline applying CIS guidelines'] }),
          ),
        ),
        system: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true it is an internal Rudder rule'),
            v.metadata({ examples: [false] }),
          ),
        ),
        tags: v.optional(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('Value of the `name` key'),
                    v.metadata({ examples: ['value'] }),
                  ),
                }),
              ),
              v.metadata({ examples: [{ customer: 'MyCompany' }] }),
            ),
          ),
        ),
        targets: v.optional(RuleTargetsSchema),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateRule'), v.description('The id of the action')),
        data: v.object({ rules: v.array(RuleWithCategorySchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('deleteRule'), v.description('The id of the action')),
        data: v.object({ rules: v.array(RuleSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('demoteToNode'), v.description('The id of the action')),
        data: v.pipe(
          v.string(),
          v.description('Success or error message'),
          v.metadata({ examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('promoteToRelay'), v.description('The id of the action')),
        data: v.pipe(
          v.string(),
          v.description('Success or error message'),
          v.metadata({ examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('getAllSecrets'), v.description('The id of the action')),
        data: v.object({
          secrets: v.pipe(
            v.array(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the secret to identify it more easily'),
                  v.metadata({ examples: ['Password of my super secret user account'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the secret used as a reference on the value'),
                  v.metadata({ examples: ['secret-password'] }),
                ),
              }),
            ),
            v.description('List of API version and status'),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('updateSecret'), v.description('The id of the action')),
        data: v.object({
          secrets: v.pipe(
            v.array(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the secret to identify it more easily'),
                  v.metadata({ examples: ['Password of my super secret user account'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the secret used as a reference on the value'),
                  v.metadata({ examples: ['secret-password'] }),
                ),
              }),
            ),
            v.description('List of API version and status'),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('addSecret'), v.description('The id of the action')),
        data: v.object({
          secrets: v.pipe(
            v.array(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the secret to identify it more easily'),
                  v.metadata({ examples: ['Password of my super secret user account'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the secret used as a reference on the value'),
                  v.metadata({ examples: ['secret-password'] }),
                ),
              }),
            ),
            v.description('List of API version and status'),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(v.object({ name: v.string() }))
    .output(
      v.object({
        action: v.pipe(v.literal('getSecret'), v.description('The id of the action')),
        data: v.object({
          secrets: v.pipe(
            v.array(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the secret to identify it more easily'),
                  v.metadata({ examples: ['Password of my super secret user account'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the secret used as a reference on the value'),
                  v.metadata({ examples: ['secret-password'] }),
                ),
              }),
            ),
            v.description('List of API version and status'),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(v.object({ name: v.string() }))
    .output(
      v.object({
        action: v.pipe(v.literal('deleteSecret'), v.description('The id of the action')),
        data: v.object({
          secrets: v.pipe(
            v.array(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the secret to identify it more easily'),
                  v.metadata({ examples: ['Password of my super secret user account'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the secret used as a reference on the value'),
                  v.metadata({ examples: ['secret-password'] }),
                ),
              }),
            ),
            v.description('List of API version and status'),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('getAllSettings'), v.description('The id of the action')),
        data: v.pipe(
          v.object({
            settings: v.object({
              allowed_networks: v.optional(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        allowed_networks: v.pipe(
                          v.array(
                            v.pipe(
                              v.string(),
                              v.description(
                                'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                              ),
                              v.metadata({ examples: ['192.168.40.0/24'] }),
                            ),
                          ),
                          v.description('List of allowed networks'),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('Rudder id of the policy server'),
                          v.metadata({ examples: ['root'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'List of allowed networks for each policy server (root and relays)',
                  ),
                ),
              ),
              change_message_prompt: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Explanation to display'),
                  v.metadata({ examples: ['Please provide a reason for this change'] }),
                ),
              ),
              display_recent_changes_graphs: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Display changes graphs'),
                  v.metadata({ examples: [true] }),
                ),
              ),
              enable_change_message: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Enable change audit logs'),
                  v.metadata({ examples: [true] }),
                ),
              ),
              enable_change_request: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Enable Change Requests'),
                  v.metadata({ examples: [false] }),
                ),
              ),
              enable_javascript_directives: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Enable script evaluation in Directives'),
                  v.metadata({ examples: ['enabled'] }),
                ),
              ),
              enable_self_deployment: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow self deployment'),
                  v.metadata({ examples: [true] }),
                ),
              ),
              enable_self_validation: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow self validation'),
                  v.metadata({ examples: [true] }),
                ),
              ),
              first_run_hour: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('First agent run time - hour'),
                  v.metadata({ examples: [0] }),
                ),
              ),
              first_run_minute: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('First agent run time - minute'),
                  v.metadata({ examples: [0] }),
                ),
              ),
              global_policy_mode: v.optional(
                v.pipe(
                  v.picklist(['enforce', 'audit']),
                  v.description('Define the default setting for global policy mode'),
                  v.metadata({ examples: ['enforce'] }),
                ),
              ),
              global_policy_mode_overridable: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow overrides on this default setting'),
                  v.metadata({ examples: [true] }),
                ),
              ),
              heartbeat_frequency: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
                  ),
                  v.metadata({ examples: [10] }),
                ),
              ),
              mandatory_change_message: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Make message mandatory'),
                  v.metadata({ examples: [false] }),
                ),
              ),
              modified_file_ttl: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of days to retain modified files'),
                  v.metadata({ examples: [7] }),
                ),
              ),
              node_accept_duplicated_hostname: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Allow acceptation of a pending node when another one with the same hostname is already accepted',
                ),
                v.metadata({ examples: [false] }),
              ),
              node_onaccept_default_policyMode: v.optional(
                v.pipe(
                  v.picklist(['default', 'enforce', 'audit']),
                  v.description('Default policy mode for accepted node'),
                  v.metadata({ examples: ['default'] }),
                ),
              ),
              node_onaccept_default_state: v.optional(
                v.pipe(
                  v.picklist([
                    'enabled',
                    'ignored',
                    'empty-policies',
                    'initializing',
                    'preparing-eol',
                  ]),
                  v.description('Set default state for node when they are accepted within Rudder'),
                  v.metadata({ examples: ['enabled'] }),
                ),
              ),
              output_file_ttl: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of days to retain agent output files'),
                  v.metadata({ examples: [7] }),
                ),
              ),
              relay_server_synchronization_method: v.optional(
                v.pipe(
                  v.picklist(['classic', 'rsync', 'disabled']),
                  v.description(
                    'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
                  ),
                  v.metadata({ examples: ['classic'] }),
                ),
              ),
              relay_server_synchronize_policies: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
                  ),
                  v.metadata({ examples: [true] }),
                ),
              ),
              relay_server_synchronize_shared_files: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
                  ),
                ),
              ),
              reporting_mode: v.optional(
                v.pipe(
                  v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
                  v.description('Compliance reporting mode'),
                  v.metadata({ examples: ['full-compliance'] }),
                ),
              ),
              require_time_synchronization: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Require time synchronization between nodes and policy server'),
                  v.metadata({ examples: [true] }),
                ),
              ),
              rudder_compute_changes: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Compute list of changes (repaired reports) per rule'),
              ),
              rudder_compute_dyngroups_max_parallelism: v.pipe(
                v.optional(v.string(), '1'),
                v.description(
                  'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                ),
              ),
              rudder_generation_compute_dyngroups: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Recompute all dynamic groups at the start of policy generation'),
              ),
              rudder_generation_continue_on_error: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Policy generation continues on error during NodeConfiguration evaluation',
                ),
              ),
              rudder_generation_delay: v.pipe(
                v.optional(v.string(), '0 seconds'),
                v.description(
                  'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
                ),
              ),
              rudder_generation_js_timeout: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 30),
                v.description(
                  'Policy generation JS evaluation of directive parameter timeout in seconds',
                ),
              ),
              rudder_generation_max_parallelism: v.pipe(
                v.optional(v.string(), 'x0.5'),
                v.description(
                  'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
                ),
              ),
              rudder_generation_policy: v.pipe(
                v.optional(v.string(), 'all'),
                v.description(
                  "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
                ),
              ),
              rudder_report_protocol_default: v.optional(
                v.pipe(
                  v.picklist(['HTTPS', 'SYSLOG']),
                  v.description('Default reporting protocol used'),
                  v.metadata({ examples: ['HTTPS'] }),
                ),
              ),
              rudder_save_db_compliance_details: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Store all compliance details in database'),
              ),
              rudder_save_db_compliance_levels: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Store all compliance levels in database'),
              ),
              rudder_verify_certificates: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Enforce certificate validation in all HTTPS calls'),
              ),
              run_frequency: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Agent run schedule - time between agent runs (in minutes)'),
                  v.metadata({ examples: [5] }),
                ),
              ),
              send_metrics: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Send anonymous usage statistics'),
                  v.metadata({ examples: ['not defined'] }),
                ),
              ),
              splay_time: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Maximum delay after scheduled run time (random interval)'),
                  v.metadata({ examples: [5] }),
                ),
              ),
              unexpected_unbound_var_values: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'Allows multiple reports for configuration based on a multivalued variable',
                ),
              ),
            }),
          }),
          v.description('Information about the setting'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getAllowedNetworks'), v.description('The id of the action')),
        data: v.pipe(
          v.object({
            settings: v.object({
              allowed_networks: v.pipe(
                v.array(v.any()),
                v.description('Array of allowed networks'),
                v.metadata({ examples: [['162.168.1.0/24', '192.168.2.0/24']] }),
              ),
            }),
          }),
          v.description('Information about the allowed_networks settings'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Target policy server ID'),
          v.metadata({ examples: ['root'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        value: v.optional(
          v.pipe(
            v.object({}),
            v.description('New value of the allowed networks'),
            v.metadata({ examples: ['enforce'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('modifyAllowedNetworks'), v.description('The id of the action')),
        data: v.pipe(
          v.pipe(
            v.looseObject({
              allowed_networks: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('Array of allowed networks'),
                  v.metadata({ examples: [['162.168.1.0/24', '192.168.2.0/24']] }),
                ),
              ),
            }),
            v.check((input) => ['settings'].every((key) => key in input)),
          ),
          v.description('Information about the allowed_networks settings'),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The id of the modified node'))),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        allowed_networks: v.optional(
          v.partial(
            v.object({
              add: v.pipe(
                v.array(v.any()),
                v.description(
                  'List of networks to add to existing allowed networks for that server',
                ),
                v.metadata({ examples: [['192.168.2.0/24', '192.168.0.0/16']] }),
              ),
              delete: v.pipe(
                v.array(v.any()),
                v.description(
                  'List of networks to remove from existing allowed networks for that server',
                ),
                v.metadata({ examples: [['162.168.1.0/24']] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('modifySetting'), v.description('The id of the action')),
        data: v.pipe(
          v.pipe(
            v.looseObject({
              allowed_networks: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('Array of allowed networks'),
                  v.metadata({ examples: [['192.168.2.0/24', '192.168.0.0/16']] }),
                ),
              ),
            }),
            v.check((input) => ['settings'].every((key) => key in input)),
          ),
          v.description('Information about the allowed_networks settings'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(
      v.object({ settingId: v.pipe(v.string(), v.metadata({ examples: ['global_policy_mode'] })) }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('getSetting'), v.description('The id of the action')),
        data: v.pipe(
          v.pipe(
            v.looseObject({
              settingId: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Id and value of the property'),
                  v.metadata({ examples: ['value'] }),
                ),
              ),
            }),
            v.check((input) => ['settings'].every((key) => key in input)),
          ),
          v.description('Information about the setting'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Id of the setting'),
          v.metadata({ examples: ['global_policy_mode'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        settingId: v.pipe(v.string(), v.metadata({ examples: ['global_policy_mode'] })),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('New value of the setting'),
            v.metadata({ examples: ['enforce'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('modifySetting'), v.description('The id of the action')),
        data: v.pipe(
          v.pipe(
            v.looseObject({
              settingId: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Id and value of the property'),
                  v.metadata({ examples: ['value'] }),
                ),
              ),
            }),
            v.check((input) => ['settings'].every((key) => key in input)),
          ),
          v.description('Information about the setting'),
        ),
        id: v.pipe(
          v.string(),
          v.description('Id of the setting'),
          v.metadata({ examples: ['global_policy_mode'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.picklist([
            'archiveFull',
            'archiveGroups',
            'archiveRules',
            'archiveDirectives',
            'archiveParameters',
          ]),
          v.description('The kind of the archive'),
          v.metadata({ examples: ['archiveFull'] }),
        ),
        data: v.object({
          full: v.array(
            v.object({
              commiter: v.pipe(v.string(), v.metadata({ examples: ['Rudder system account'] })),
              gitCommit: v.pipe(
                v.string(),
                v.metadata({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
              ),
              id: v.pipe(v.string(), v.metadata({ examples: ['2019-09-17_16-06-15.255'] })),
            }),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.picklist([
            'archiveFull',
            'archiveGroups',
            'archiveRules',
            'archiveDirectives',
            'archiveParameters',
          ]),
          v.description('The kind of the archive'),
          v.metadata({ examples: ['archiveFull'] }),
        ),
        data: v.object({
          full: v.object({
            commiter: v.pipe(v.string(), v.metadata({ examples: ['Rudder system account'] })),
            gitCommit: v.pipe(
              v.string(),
              v.metadata({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
            ),
            id: v.pipe(v.string(), v.metadata({ examples: ['2019-09-17_16-06-15.255'] })),
          }),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
        archiveRestoreKind: v.pipe(
          v.picklist(['latestArchive', 'latestCommit', 'archive ID']),
          v.description(
            'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
          ),
          v.metadata({ examples: ['latestCommit'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.picklist([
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
          ]),
          v.description('The kind of the archive'),
          v.metadata({ examples: ['archirestoreFullLatestCommitveFull'] }),
        ),
        data: v.partial(
          v.object({
            directive: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
            full: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
            groups: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
            parameters: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
            rules: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
        commitId: v.string(),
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
      v.object({
        action: v.pipe(v.literal('getHealthcheckResult'), v.description('The id of the action')),
        data: v.array(CheckSchema),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('getSystemInfo'), v.description('The id of the action')),
        data: v.pipe(
          v.object({
            rudder: v.object({
              'build-time': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.metadata({ examples: ['2019-03-25T10:11:23Z'] }),
              ),
              'full-version': v.pipe(v.string(), v.metadata({ examples: ['6.0.4'] })),
              'major-version': v.pipe(v.string(), v.metadata({ examples: ['6.0'] })),
            }),
          }),
          v.description('Information about the service'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('purgeSoftware'), v.description('The id of the action')),
        data: v.array(v.pipe(v.string(), v.description('a success message.'))),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('regeneratePolicies'), v.description('The id of the action')),
        data: v.object({ policies: v.literal('Started') }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('reloadAll'), v.description('The id of the action')),
        data: v.object({ groups: v.literal('Started'), techniques: v.literal('Started') }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('reloadGroups'), v.description('The id of the action')),
        data: v.object({ groups: v.literal('Started') }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('reloadTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: v.literal('Started') }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('getStatus'), v.description('The id of the action')),
        data: v.pipe(
          v.partial(v.object({ global: v.literal('OK') })),
          v.description('Status of the service'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('updatePolicies'), v.description('The id of the action')),
        data: v.object({ policies: v.literal('Started') }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: TechniquesSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: v.object({ technique: EditorTechniqueSchema }) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniqueCategories: CategoriesTreeSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: TechniquesSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: TechniquesVersionsSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({
          techniques: v.array(v.object({ JREditorTechnique: EditorTechniqueSchema })),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.literal('listTechniquesDirectives'),
          v.description('The id of the action'),
        ),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({
          techniques: v.array(v.object({ JREditorTechnique: EditorTechniqueSchema })),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: v.object({ technique: EditorTechniqueSchema }) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.pipe(
          v.looseObject({
            techniques: v.optional(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('Deleted technique ID'),
                  v.metadata({ examples: ['foo'] }),
                ),
                version: v.pipe(
                  v.string(),
                  v.description('Deleted technique version'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
          }),
          v.check((input) => ['resources'].every((key) => key in input)),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniqueDirectives'), v.description('The id of the action')),
        data: v.object({ directives: v.array(DirectiveSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ resources: TechniquesResourcesSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: TechniquesRevisionsSchema }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('addUser'), v.description('The id of the action')),
        data: v.object({
          addedUser: v.partial(
            v.object({
              password: v.pipe(
                v.string(),
                v.description(
                  'this password will be hashed for you if the `isPreHashed` is set on false',
                ),
                v.metadata({ examples: ['passwdWillBeStoredHashed'] }),
              ),
              role: v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
                v.description("defined user's permissions"),
              ),
              username: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
            }),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('getRole'), v.description('The id of the action')),
        data: v.array(
          v.object({
            id: v.pipe(
              v.picklist(['inventory', 'compliance', 'administrator', 'etc']),
              v.description('Name of the role'),
            ),
            rights: v.pipe(
              v.array(v.picklist(['node_read', 'userAccount_all'])),
              v.description("Role's rights"),
            ),
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })),
        isPreHahed: v.optional(
          v.pipe(
            v.union([v.literal(false), v.literal(true)]),
            v.description(
              'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
            ),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'this password will be hashed for you if the `isPreHashed` is set on false',
            ),
            v.metadata({ examples: ['passwdWillBeStoredHashed'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
            v.description("Defined user's permissions"),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateUser'), v.description('The id of the action')),
        data: v.object({
          updatedUser: v.object({
            password: v.pipe(
              v.string(),
              v.description('New password given'),
              v.metadata({ examples: ['Titi'] }),
            ),
            role: v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
              v.description("defined user's permissions"),
            ),
            username: v.pipe(
              v.string(),
              v.description('New Username'),
              v.metadata({ examples: ['Titi'] }),
            ),
          }),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('getUserInfo'), v.description('The id of the action')),
        data: v.object({
          digest: v.picklist(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
          users: v.array(UsersSchema),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('reloadUserConf'), v.description('The id of the action')),
        data: v.object({
          reload: v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['Done'] })) }),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }))
    .output(
      v.object({
        action: v.pipe(v.literal('deleteUser'), v.description('The id of the action')),
        data: v.object({
          deletedUser: v.object({
            username: v.pipe(
              v.string(),
              v.description('Username of the deleted user'),
              v.metadata({ examples: ['Toto'] }),
            ),
          }),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        action: v.pipe(v.literal('listUsers'), v.description('The id of the action')),
        data: v.array(ValidatedUserSchema),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
      v.object({
        validatedUsers: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['John Do'] }))),
          v.description('list of user to put in validated list'),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('addUser'), v.description('The id of the action')),
        data: ValidatedUserSchema,
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }))
    .output(
      v.object({
        action: v.pipe(v.literal('listUsers'), v.description('The id of the action')),
        data: v.pipe(
          v.string(),
          v.description('the user removed from validated list'),
          v.metadata({ examples: ['John Do'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    ),
}
