import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BypassedGatesSchema,
  ConflictsSchema,
  DashboardSchema,
  ExperimentRuleSchema,
  ExplorationPopulationSchema,
  FeatureRevisionV2Schema,
  FeatureV2Schema,
  FeatureWithRevisionsV2Schema,
  LogSchema,
  PaginationFieldsSchema,
  SafeRolloutRuleSchema,
  TargetingRuleSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Features: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description('The number of items to return'),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('How many items to skip (use in conjunction with limit for pagination)'),
        ),
        projectId: v.optional(v.pipe(v.string(), v.description('Filter by project id'))),
        clientKey: v.optional(
          v.pipe(v.string(), v.description("Filter by a SDK connection's client key")),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to include archived features. Defaults to `false` (non-archived only). Pass `true` to include archived features alongside non-archived ones.',
            ),
          ),
        ),
        skipPagination: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
          ),
        ),
      }),
    )
    .output(
      v.intersect([v.strictObject({ features: v.array(FeatureV2Schema) }), PaginationFieldsSchema]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Features: t.procedure
    .input(
      v.object({
        skipSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `ignoreWarnings` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_.:\|\-]+$/), v.minCodePoints(1)),
          v.description(
            "Unique, permanent key, shown as the Feature Flag's name in the UI and used in code. Keep it short. If `featureRegexValidator` in `GET /api/v1/settings` is set, follow it (`featureKeyExample` shows the format); otherwise use kebab-case (e.g. `checkout-express-pay`). Put context in `description`.",
          ),
        ),
        archived: v.optional(v.boolean()),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
            ),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. When omitted, it defaults to the requesting member: a personal access token's owner, or the member an organization API key assumes. An organization API key acting as itself must send it, or the request fails with a 400.",
            ),
          ),
        ),
        project: v.optional(v.pipe(v.string(), v.description('An associated project ID'))),
        targetingAllProjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
            ),
          ),
        ),
        targetingProjects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
            ),
          ),
        ),
        valueType: v.pipe(
          v.picklist(['boolean', 'string', 'number', 'json']),
          v.description('The data type of the feature payload. Boolean by default.'),
        ),
        defaultValue: v.pipe(
          v.string(),
          v.description(
            'Default value when feature is enabled. Type must match `valueType`. In Config mode (`baseConfig` set) the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
          ),
        ),
        baseConfig: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Key of the config backing this flag ("Config mode"). Requires `valueType: "json"` and a live config. The config supplies the base JSON and schema; `defaultValue` and rule values are override patches on top. null or omitted for a plain flag.',
            ),
          ),
        ),
        defaultValueConfig: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Tags for filtering and grouping. Use these instead of encoding groups in names.',
            ),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(10000)),
                      v.description(
                        'Short note on why the rule exists (e.g. `Beta testers only`).',
                      ),
                    ),
                  ),
                  condition: v.optional(v.string()),
                  savedGroups: v.optional(
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                  ),
                  savedGroupTargeting: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          matchType: v.picklist(['all', 'any', 'none']),
                          savedGroups: v.array(v.string()),
                        }),
                      ),
                      v.description(
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  pendingRamp: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  rampScheduleId: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  scheduleType: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  prerequisites: v.optional(
                    v.array(
                      v.strictObject({
                        id: v.pipe(v.string(), v.description('Feature ID')),
                        condition: v.string(),
                      }),
                    ),
                  ),
                  scheduleRules: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          timestamp: v.pipe(
                            v.union([
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.null(),
                            ]),
                            v.description('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                          ),
                          enabled: v.boolean(),
                        }),
                      ),
                      v.description(
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  id: v.optional(v.string()),
                  enabled: v.optional(v.boolean()),
                  type: v.literal('force'),
                  value: v.string(),
                  config: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                      ),
                    ),
                  ),
                  sparse: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                      ),
                    ),
                  ),
                  allEnvironments: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('When true the rule applies to all environments (default).'),
                    ),
                  ),
                  environments: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      ),
                    ),
                  ),
                  allProjects: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      ),
                    ),
                  ),
                  projects: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      ),
                    ),
                  ),
                }),
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(10000)),
                      v.description(
                        'Short note on why the rule exists (e.g. `Beta testers only`).',
                      ),
                    ),
                  ),
                  condition: v.optional(v.string()),
                  savedGroups: v.optional(
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                  ),
                  savedGroupTargeting: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          matchType: v.picklist(['all', 'any', 'none']),
                          savedGroups: v.array(v.string()),
                        }),
                      ),
                      v.description(
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  pendingRamp: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  rampScheduleId: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  scheduleType: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  prerequisites: v.optional(
                    v.array(
                      v.strictObject({
                        id: v.pipe(v.string(), v.description('Feature ID')),
                        condition: v.string(),
                      }),
                    ),
                  ),
                  scheduleRules: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          timestamp: v.pipe(
                            v.union([
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.null(),
                            ]),
                            v.description('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                          ),
                          enabled: v.boolean(),
                        }),
                      ),
                      v.description(
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  id: v.optional(v.string()),
                  enabled: v.optional(v.boolean()),
                  type: v.literal('rollout'),
                  value: v.string(),
                  config: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                      ),
                    ),
                  ),
                  sparse: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                      ),
                    ),
                  ),
                  coverage: v.number(),
                  hashAttribute: v.string(),
                  fallbackAttribute: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
                      ),
                    ),
                  ),
                  seed: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Optional seed for the hash function; defaults to the rule id'),
                    ),
                  ),
                  hashVersion: v.optional(v.union([v.literal(1), v.literal(2)])),
                  allEnvironments: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('When true the rule applies to all environments (default).'),
                    ),
                  ),
                  environments: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      ),
                    ),
                  ),
                  allProjects: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      ),
                    ),
                  ),
                  projects: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      ),
                    ),
                  ),
                }),
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(10000)),
                      v.description(
                        'Short note on why the rule exists (e.g. `Beta testers only`).',
                      ),
                    ),
                  ),
                  id: v.optional(v.string()),
                  enabled: v.optional(v.boolean()),
                  type: v.literal('experiment-ref'),
                  condition: v.optional(v.string()),
                  savedGroups: v.optional(
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                  ),
                  savedGroupTargeting: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          matchType: v.picklist(['all', 'any', 'none']),
                          savedGroups: v.array(v.string()),
                        }),
                      ),
                      v.description(
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  pendingRamp: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  rampScheduleId: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  scheduleType: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  prerequisites: v.optional(
                    v.array(
                      v.strictObject({
                        id: v.pipe(v.string(), v.description('Feature ID')),
                        condition: v.string(),
                      }),
                    ),
                  ),
                  scheduleRules: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          timestamp: v.pipe(
                            v.union([
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.null(),
                            ]),
                            v.description('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                          ),
                          enabled: v.boolean(),
                        }),
                      ),
                      v.description(
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  variations: v.array(
                    v.strictObject({
                      value: v.string(),
                      variationId: v.string(),
                      config: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                          ),
                        ),
                      ),
                    }),
                  ),
                  experimentId: v.string(),
                  sparse: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                      ),
                    ),
                  ),
                  allEnvironments: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('When true the rule applies to all environments (default).'),
                    ),
                  ),
                  environments: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      ),
                    ),
                  ),
                  allProjects: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      ),
                    ),
                  ),
                  projects: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      ),
                    ),
                  ),
                }),
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(10000)),
                      v.description(
                        'Short note on why the rule exists (e.g. `Beta testers only`).',
                      ),
                    ),
                  ),
                  id: v.optional(v.string()),
                  enabled: v.optional(v.boolean()),
                  type: v.literal('safe-rollout'),
                  condition: v.optional(v.string()),
                  savedGroups: v.optional(
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                  ),
                  savedGroupTargeting: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          matchType: v.picklist(['all', 'any', 'none']),
                          savedGroups: v.array(v.string()),
                        }),
                      ),
                      v.description(
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  pendingRamp: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  rampScheduleId: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  scheduleType: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  prerequisites: v.optional(
                    v.array(
                      v.strictObject({
                        id: v.pipe(v.string(), v.description('Feature ID')),
                        condition: v.string(),
                      }),
                    ),
                  ),
                  scheduleRules: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          timestamp: v.pipe(
                            v.union([
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.null(),
                            ]),
                            v.description('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                          ),
                          enabled: v.boolean(),
                        }),
                      ),
                      v.description(
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  controlValue: v.string(),
                  variationValue: v.string(),
                  hashAttribute: v.string(),
                  trackingKey: v.optional(v.string()),
                  seed: v.optional(v.string()),
                  safeRolloutId: v.pipe(
                    v.string(),
                    v.description(
                      'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
                    ),
                  ),
                  status: v.optional(v.picklist(['running', 'released', 'rolled-back', 'stopped'])),
                  allEnvironments: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('When true the rule applies to all environments (default).'),
                    ),
                  ),
                  environments: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      ),
                    ),
                  ),
                  allProjects: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      ),
                    ),
                  ),
                  projects: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      ),
                    ),
                  ),
                }),
              ]),
            ),
            v.description(
              'Feature rules. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
            ),
          ),
        ),
        environments: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.partial(
                v.strictObject({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether the Feature Flag is enabled in this environment.'),
                  ),
                }),
              ),
            ),
            v.description(
              'Per-environment enabled state, keyed by environment ID. An environment you leave out uses its "Default state for new features" setting, which may be enabled. To create the Feature Flag disabled, list every environment with `enabled: false`. Rules go on the top-level `rules` field.',
            ),
          ),
        ),
        prerequisites: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Feature IDs. Each feature must evaluate to `true`'),
          ),
        ),
        jsonSchema: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
            ),
          ),
        ),
        customFields: v.optional(v.record(v.string(), v.string())),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Comment to record on the feature's initial revision. Defaults to an empty comment.",
            ),
          ),
        ),
        skipHooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        allowUnscopedRules: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ feature: FeatureV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FeaturesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The id of the requested resource')),
        withRevisions: v.optional(
          v.pipe(
            v.picklist(['all', 'drafts', 'published', 'none']),
            v.description('Also return feature revisions (all, draft, or published statuses)'),
          ),
        ),
      }),
    )
    .output(v.strictObject({ feature: FeatureWithRevisionsV2Schema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The id of the requested resource')),
        skipSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `ignoreWarnings` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
            ),
          ),
        ),
        archived: v.optional(v.boolean()),
        project: v.optional(v.pipe(v.string(), v.description('An associated project ID'))),
        targetingAllProjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
            ),
          ),
        ),
        targetingProjects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
            ),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
            ),
          ),
        ),
        defaultValue: v.optional(v.string()),
        baseConfig: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The config backing this flag, fixed at creation. Cannot be changed by an update — resend the current value or omit it; a different value is rejected.',
            ),
          ),
        ),
        defaultValueConfig: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Tags for filtering and grouping. Use these instead of encoding groups in names. Replaces the existing tags completely.',
            ),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(10000)),
                      v.description(
                        'Short note on why the rule exists (e.g. `Beta testers only`).',
                      ),
                    ),
                  ),
                  condition: v.optional(v.string()),
                  savedGroups: v.optional(
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                  ),
                  savedGroupTargeting: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          matchType: v.picklist(['all', 'any', 'none']),
                          savedGroups: v.array(v.string()),
                        }),
                      ),
                      v.description(
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  pendingRamp: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  rampScheduleId: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  scheduleType: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  prerequisites: v.optional(
                    v.array(
                      v.strictObject({
                        id: v.pipe(v.string(), v.description('Feature ID')),
                        condition: v.string(),
                      }),
                    ),
                  ),
                  scheduleRules: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          timestamp: v.pipe(
                            v.union([
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.null(),
                            ]),
                            v.description('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                          ),
                          enabled: v.boolean(),
                        }),
                      ),
                      v.description(
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  id: v.optional(v.string()),
                  enabled: v.optional(v.boolean()),
                  type: v.literal('force'),
                  value: v.string(),
                  config: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                      ),
                    ),
                  ),
                  sparse: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                      ),
                    ),
                  ),
                  allEnvironments: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('When true the rule applies to all environments (default).'),
                    ),
                  ),
                  environments: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      ),
                    ),
                  ),
                  allProjects: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      ),
                    ),
                  ),
                  projects: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      ),
                    ),
                  ),
                }),
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(10000)),
                      v.description(
                        'Short note on why the rule exists (e.g. `Beta testers only`).',
                      ),
                    ),
                  ),
                  condition: v.optional(v.string()),
                  savedGroups: v.optional(
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                  ),
                  savedGroupTargeting: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          matchType: v.picklist(['all', 'any', 'none']),
                          savedGroups: v.array(v.string()),
                        }),
                      ),
                      v.description(
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  pendingRamp: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  rampScheduleId: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  scheduleType: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  prerequisites: v.optional(
                    v.array(
                      v.strictObject({
                        id: v.pipe(v.string(), v.description('Feature ID')),
                        condition: v.string(),
                      }),
                    ),
                  ),
                  scheduleRules: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          timestamp: v.pipe(
                            v.union([
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.null(),
                            ]),
                            v.description('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                          ),
                          enabled: v.boolean(),
                        }),
                      ),
                      v.description(
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  id: v.optional(v.string()),
                  enabled: v.optional(v.boolean()),
                  type: v.literal('rollout'),
                  value: v.string(),
                  config: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                      ),
                    ),
                  ),
                  sparse: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                      ),
                    ),
                  ),
                  coverage: v.number(),
                  hashAttribute: v.string(),
                  fallbackAttribute: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
                      ),
                    ),
                  ),
                  seed: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Optional seed for the hash function; defaults to the rule id'),
                    ),
                  ),
                  hashVersion: v.optional(v.union([v.literal(1), v.literal(2)])),
                  allEnvironments: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('When true the rule applies to all environments (default).'),
                    ),
                  ),
                  environments: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      ),
                    ),
                  ),
                  allProjects: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      ),
                    ),
                  ),
                  projects: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      ),
                    ),
                  ),
                }),
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(10000)),
                      v.description(
                        'Short note on why the rule exists (e.g. `Beta testers only`).',
                      ),
                    ),
                  ),
                  id: v.optional(v.string()),
                  enabled: v.optional(v.boolean()),
                  type: v.literal('experiment-ref'),
                  condition: v.optional(v.string()),
                  savedGroups: v.optional(
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                  ),
                  savedGroupTargeting: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          matchType: v.picklist(['all', 'any', 'none']),
                          savedGroups: v.array(v.string()),
                        }),
                      ),
                      v.description(
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  pendingRamp: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  rampScheduleId: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  scheduleType: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  prerequisites: v.optional(
                    v.array(
                      v.strictObject({
                        id: v.pipe(v.string(), v.description('Feature ID')),
                        condition: v.string(),
                      }),
                    ),
                  ),
                  scheduleRules: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          timestamp: v.pipe(
                            v.union([
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.null(),
                            ]),
                            v.description('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                          ),
                          enabled: v.boolean(),
                        }),
                      ),
                      v.description(
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  variations: v.array(
                    v.strictObject({
                      value: v.string(),
                      variationId: v.string(),
                      config: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                          ),
                        ),
                      ),
                    }),
                  ),
                  experimentId: v.string(),
                  sparse: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                      ),
                    ),
                  ),
                  allEnvironments: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('When true the rule applies to all environments (default).'),
                    ),
                  ),
                  environments: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      ),
                    ),
                  ),
                  allProjects: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      ),
                    ),
                  ),
                  projects: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      ),
                    ),
                  ),
                }),
                v.strictObject({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(10000)),
                      v.description(
                        'Short note on why the rule exists (e.g. `Beta testers only`).',
                      ),
                    ),
                  ),
                  id: v.optional(v.string()),
                  enabled: v.optional(v.boolean()),
                  type: v.literal('safe-rollout'),
                  condition: v.optional(v.string()),
                  savedGroups: v.optional(
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                  ),
                  savedGroupTargeting: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          matchType: v.picklist(['all', 'any', 'none']),
                          savedGroups: v.array(v.string()),
                        }),
                      ),
                      v.description(
                        'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  pendingRamp: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  rampScheduleId: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  scheduleType: v.optional(
                    v.pipe(
                      v.any(),
                      v.description(
                        'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                      ),
                    ),
                  ),
                  prerequisites: v.optional(
                    v.array(
                      v.strictObject({
                        id: v.pipe(v.string(), v.description('Feature ID')),
                        condition: v.string(),
                      }),
                    ),
                  ),
                  scheduleRules: v.optional(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          timestamp: v.pipe(
                            v.union([
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.null(),
                            ]),
                            v.description('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                          ),
                          enabled: v.boolean(),
                        }),
                      ),
                      v.description(
                        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                  controlValue: v.string(),
                  variationValue: v.string(),
                  hashAttribute: v.string(),
                  trackingKey: v.optional(v.string()),
                  seed: v.optional(v.string()),
                  safeRolloutId: v.pipe(
                    v.string(),
                    v.description(
                      'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
                    ),
                  ),
                  status: v.optional(v.picklist(['running', 'released', 'rolled-back', 'stopped'])),
                  allEnvironments: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('When true the rule applies to all environments (default).'),
                    ),
                  ),
                  environments: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                      ),
                    ),
                  ),
                  allProjects: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                      ),
                    ),
                  ),
                  projects: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                      ),
                    ),
                  ),
                }),
              ]),
            ),
            v.description(
              'Replaces all feature rules atomically. Behavior differs from v1: v1 PUT applies per-environment patches, v2 PUT swaps the entire `rules` array in one revision. To preserve existing rules during a partial edit, GET the feature first, mutate the returned `rules` array, and PUT the full array back. Safe-rollout rules round-trip via their `safeRolloutId` (creation requires `POST /v2/features/:id/revisions/:version/rules`).',
            ),
          ),
        ),
        environments: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.partial(
                v.strictObject({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether the Feature Flag is enabled in this environment.'),
                  ),
                }),
              ),
            ),
            v.description(
              'Per-environment enabled state. V2 rules are specified on the top-level `rules` field.',
            ),
          ),
        ),
        prerequisites: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Feature IDs. Each feature must evaluate to `true`'),
          ),
        ),
        jsonSchema: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
            ),
          ),
        ),
        customFields: v.optional(v.record(v.string(), v.string())),
        holdout: v.optional(
          v.pipe(
            v.union([
              v.strictObject({
                id: v.pipe(v.string(), v.description('Holdout ID')),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'The feature value assigned to users in the holdout treatment group',
                  ),
                ),
              }),
              v.null(),
            ]),
            v.description(
              'Holdout to assign this feature to. Pass `null` to remove the feature from its current holdout. Omit the field entirely to leave the holdout unchanged.\n',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comment to record on the revision this update publishes, when it publishes one. Defaults to "Created via REST API".',
            ),
          ),
        ),
        skipHooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        allowUnscopedRules: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        feature: FeatureV2Schema,
        bypassedGates: v.optional(
          v.pipe(
            v.array(BypassedGatesSchema),
            v.description(
              "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2FeaturesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The id of the requested resource')) }))
    .output(
      v.strictObject({
        deletedId: v.pipe(
          v.string(),
          v.description('The ID of the deleted feature'),
          v.metadata({ examples: ['feature-123'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdToggle: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The id of the requested resource')),
        reason: v.optional(v.string()),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comment to record on the revision this toggle publishes, when it changes any environment. Defaults to "Created via REST API". (`reason` is recorded in the audit log only.)',
            ),
          ),
        ),
        environments: v.record(
          v.string(),
          v.union([
            v.literal(true),
            v.literal(false),
            v.literal('true'),
            v.literal('false'),
            v.literal('1'),
            v.literal('0'),
            v.literal(1),
            v.literal(0),
            v.literal(''),
          ]),
        ),
      }),
    )
    .output(
      v.strictObject({
        feature: FeatureV2Schema,
        bypassedGates: v.optional(
          v.pipe(
            v.array(BypassedGatesSchema),
            v.description(
              "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevert: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The id of the requested resource')),
        revision: v.number(),
        comment: v.optional(v.string()),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        skipSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        skipHooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        feature: FeatureV2Schema,
        bypassedGates: v.optional(
          v.pipe(
            v.array(BypassedGatesSchema),
            v.description(
              "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FeatureKeys: t.procedure
    .input(
      v.partial(v.object({ projectId: v.pipe(v.string(), v.description('Filter by project id')) })),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2StaleFeatures: t.procedure
    .input(
      v.object({
        ids: v.pipe(
          v.string(),
          v.description(
            'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        features: v.pipe(
          v.record(
            v.string(),
            v.strictObject({
              featureId: v.string(),
              isStale: v.boolean(),
              staleReason: v.union([
                v.picklist([
                  'never-stale',
                  'recently-updated',
                  'active-draft',
                  'has-dependents',
                  'no-rules',
                  'rules-one-sided',
                  'abandoned-draft',
                  'toggled-off',
                  'active-experiment',
                  'temp-rollout',
                  'old-temp-rollout',
                  'has-rules',
                ]),
                v.null(),
              ]),
              neverStale: v.boolean(),
              staleByEnv: v.optional(
                v.record(
                  v.string(),
                  v.strictObject({
                    isStale: v.boolean(),
                    reason: v.union([
                      v.picklist([
                        'no-rules',
                        'rules-one-sided',
                        'abandoned-draft',
                        'toggled-off',
                        'active-experiment',
                        'temp-rollout',
                        'old-temp-rollout',
                        'has-rules',
                        'recently-updated',
                        'active-draft',
                        'has-dependents',
                      ]),
                      v.null(),
                    ]),
                    evaluatesTo: v.optional(v.string()),
                    tempRollout: v.optional(v.picklist(['temp-rollout', 'old-temp-rollout'])),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'Map of feature ID to stale status. Only requested features that were found and readable are included.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FeatureRevisions: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description('The number of items to return'),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('How many items to skip (use in conjunction with limit for pagination)'),
        ),
        skipPagination: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
          ),
        ),
        featureId: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.union([v.string(), v.array(v.string())]),
            v.description(
              'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
            ),
          ),
        ),
        author: v.optional(v.string()),
        mine: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, return only revisions authored by or contributed to by the calling user.',
            ),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to include revisions for archived features. Defaults to `false` (non-archived features only). Pass `true` to include revisions for archived features alongside non-archived ones.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        revisions: v.array(FeatureRevisionV2Schema),
        limit: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        count: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        hasMore: v.boolean(),
        nextOffset: v.nullable(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FeaturesIdRevisions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The id of the requested resource')),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description('The number of items to return'),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('How many items to skip (use in conjunction with limit for pagination)'),
        ),
        skipPagination: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.string(), v.array(v.string())]),
            v.description(
              'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
            ),
          ),
        ),
        author: v.optional(v.string()),
        mine: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, return only revisions authored by or contributed to by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role. Mutually exclusive with `author`.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        revisions: v.array(FeatureRevisionV2Schema),
        limit: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        count: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
        hasMore: v.boolean(),
        nextOffset: v.nullable(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisions: t.procedure
    .input(
      v.object({
        id: v.string(),
        overrideDraftLimit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If the organization caps concurrent drafts per feature (`maxConcurrentDrafts` setting), requests at or over the cap are rejected with a 409. Pass `true` to create the draft anyway. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('Markdown. What changed and why, for reviewers.')),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('Short draft title (e.g. `Enable for beta testers`).')),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FeaturesIdRevisionsLatest: t.procedure
    .input(
      v.object({
        id: v.string(),
        mine: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, return only the most recent active draft authored by or contributed to by the calling user.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.string(), v.array(v.string())]),
            v.description(
              'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
            ),
          ),
        ),
        author: v.optional(
          v.pipe(v.string(), v.description('Filter to drafts created by this user (userId).')),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FeaturesIdRevisionsVersion: t.procedure
    .input(v.object({ id: v.string(), version: v.pipe(v.number(), v.integer()) }))
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FeaturesIdRevisionsVersionDiff: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer()),
        format: v.optional(
          v.pipe(
            v.picklist(['minimal', 'full']),
            v.description(
              '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
            ),
          ),
        ),
        base: v.optional(
          v.pipe(
            v.union([v.literal('baseVersion'), v.literal('live'), v.pipe(v.number(), v.integer())]),
            v.description(
              "Compare against: `baseVersion` (default — the revision's own `baseVersion`, matches the in-app review view), `live` (the currently-live revision), or an integer version (an arbitrary historical revision).",
            ),
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.strictObject({
          diff: v.strictObject({
            name: v.pipe(v.string(), v.description('The feature key.')),
            type: v.literal('feature'),
            from: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Version number this revision was diffed against (the before).'),
            ),
            to: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Version number being diffed (the after).'),
            ),
            changes: v.array(
              v.pipe(
                v.looseObject({
                  field: v.string(),
                  change: v.picklist(['added', 'removed', 'modified']),
                }),
                v.check((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      ['field', 'change'].includes(key) || v.safeParse(v.any(), value).success,
                  ),
                ),
              ),
            ),
            supplemental: v.optional(
              v.array(
                v.pipe(
                  v.looseObject({
                    name: v.string(),
                    type: v.string(),
                    change: v.picklist(['added', 'removed', 'modified']),
                  }),
                  v.check((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['name', 'type', 'change'].includes(key) ||
                        v.safeParse(v.any(), value).success,
                    ),
                  ),
                ),
              ),
            ),
          }),
        }),
        v.strictObject({
          diff: v.strictObject({
            name: v.pipe(v.string(), v.description('The feature key.')),
            type: v.literal('feature'),
            from: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Version number this revision was diffed against (the before).'),
            ),
            to: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Version number being diffed (the after).'),
            ),
            before: v.record(v.string(), v.any()),
            after: v.record(v.string(), v.any()),
            supplemental: v.optional(
              v.array(
                v.strictObject({
                  name: v.string(),
                  type: v.string(),
                  before: v.optional(v.union([v.any(), v.null()])),
                  after: v.optional(v.union([v.any(), v.null()])),
                }),
              ),
            ),
          }),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2FeaturesIdRevisionsVersionMetadata: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        comment: v.optional(
          v.pipe(v.string(), v.description('Markdown. What changed and why, for reviewers.')),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('Short draft title (e.g. `Enable for beta testers`).')),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
            ),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
            ),
          ),
        ),
        project: v.optional(v.string()),
        targetingAllProjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Stage delivering this feature to every project. Requires the `targetFeatures` permission unscoped to any project.',
            ),
          ),
        ),
        targetingProjects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Stage the secondary project IDs this feature is delivered to. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project.',
            ),
          ),
        ),
        tags: v.optional(v.array(v.string())),
        neverStale: v.optional(v.boolean()),
        customFields: v.optional(v.record(v.string(), v.any())),
        jsonSchema: v.optional(
          v.pipe(
            v.strictObject({
              schemaType: v.picklist(['schema', 'simple']),
              schema: v.string(),
              simple: v.strictObject({
                type: v.picklist(['object', 'object[]', 'primitive', 'primitive[]']),
                fields: v.array(
                  v.strictObject({
                    key: v.pipe(v.string(), v.maxCodePoints(64)),
                    type: v.picklist(['integer', 'float', 'string', 'boolean']),
                    required: v.boolean(),
                    default: v.pipe(v.string(), v.maxCodePoints(256)),
                    description: v.pipe(v.string(), v.maxCodePoints(10000)),
                    enum: v.pipe(
                      v.array(v.pipe(v.string(), v.maxCodePoints(256))),
                      v.maxLength(256),
                    ),
                    min: v.optional(v.number()),
                    max: v.optional(v.number()),
                    nullable: v.optional(v.boolean()),
                    jsonSchema: v.optional(v.string()),
                  }),
                ),
                additionalProperties: v.optional(v.boolean()),
                invariants: v.optional(
                  v.array(
                    v.strictObject({
                      name: v.pipe(v.string(), v.maxCodePoints(128)),
                      rule: v.string(),
                      message: v.pipe(v.string(), v.maxCodePoints(10000)),
                    }),
                  ),
                ),
              }),
              enabled: v.boolean(),
            }),
            v.description(
              "Validation schema to stage on the draft. The server sets `date`, so don't send it.",
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2FeaturesIdRevisionsVersionDefaultValue: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        skipSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `ignoreWarnings` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        defaultValue: v.pipe(
          v.string(),
          v.description(
            'New default value. In Config mode (feature has `baseConfig`), the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
          ),
        ),
        defaultValueConfig: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Key of a config within the feature's `baseConfig` family that the default value resolves to (the base itself or a descendant). The default is exactly that config with no overrides; pass `null` to use `baseConfig`. Do not embed `@config:` in `defaultValue` — use this field.",
            ),
          ),
        ),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        skipHooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2FeaturesIdRevisionsVersionPrerequisites: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        prerequisites: v.pipe(
          v.array(
            v.strictObject({
              id: v.pipe(v.string(), v.description('ID of a boolean feature flag')),
            }),
          ),
          v.description(
            'List of prerequisite boolean flags. When any prerequisite flag is off for a user, this flag returns its defaultValue for that user.',
          ),
        ),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2FeaturesIdRevisionsVersionHoldout: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        holdout: v.union([v.strictObject({ id: v.string(), value: v.string() }), v.null()]),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2FeaturesIdRevisionsVersionArchive: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        archived: v.boolean(),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionToggle: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        environment: v.string(),
        enabled: v.boolean(),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionRules: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        skipSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `ignoreWarnings` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        rule: v.union([TargetingRuleSchema, ExperimentRuleSchema, SafeRolloutRuleSchema]),
        rampSchedule: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                name: v.string(),
                templateId: v.string(),
                startActions: v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                        hashAttribute: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                          ),
                        ),
                        seed: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Hash seed for a promoted force rule. Defaults to the rule id.',
                          ),
                        ),
                        hashVersion: v.pipe(
                          v.union([v.union([v.literal(1), v.literal(2)]), v.null()]),
                          v.description(
                            'Hash algorithm version for a promoted force rule. Defaults to 2.',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                steps: v.array(
                  v.strictObject({
                    interval: v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                    actions: v.optional(
                      v.array(
                        v.strictObject({
                          targetType: v.optional(v.literal('feature-rule')),
                          targetId: v.optional(v.string()),
                          patch: v.partial(
                            v.strictObject({
                              ruleId: v.string(),
                              coverage: v.pipe(
                                v.union([
                                  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                                  v.null(),
                                ]),
                                v.description(
                                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                ),
                              ),
                              condition: v.nullable(v.string()),
                              savedGroups: v.union([
                                v.array(
                                  v.strictObject({
                                    match: v.picklist(['all', 'none', 'any']),
                                    ids: v.array(v.string()),
                                  }),
                                ),
                                v.null(),
                              ]),
                              prerequisites: v.union([
                                v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                                v.null(),
                              ]),
                              allEnvironments: v.nullable(v.boolean()),
                              environments: v.union([v.array(v.string()), v.null()]),
                              force: v.pipe(
                                v.any(),
                                v.description(
                                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                ),
                              ),
                              enabled: v.nullable(v.boolean()),
                            }),
                          ),
                        }),
                      ),
                    ),
                    approvalNotes: v.optional(v.nullable(v.string())),
                    monitored: v.optional(v.boolean()),
                    holdConditions: v.optional(
                      v.partial(
                        v.strictObject({
                          minSampleSize: v.pipe(v.number(), v.integer(), v.gtValue(0)),
                          requiresApproval: v.boolean(),
                        }),
                      ),
                    ),
                  }),
                ),
                endActions: v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                      }),
                    ),
                  }),
                ),
                startDate: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                  ),
                ),
                cutoffDate: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                  ),
                ),
                monitoringConfig: v.strictObject({
                  datasourceId: v.string(),
                  guardrailMetricIds: v.pipe(v.array(v.string()), v.minLength(1)),
                  signalMetricIds: v.optional(v.array(v.string())),
                  updateScheduleMinutes: v.optional(
                    v.union([v.pipe(v.number(), v.minValue(10)), v.null()]),
                  ),
                  monitoringMode: v.optional(v.picklist(['auto', 'manual'])),
                  autoUpdate: v.optional(v.boolean()),
                  srmAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficGracePeriodHours: v.optional(
                    v.pipe(
                      v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                      v.description(
                        'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      ),
                    ),
                  ),
                  multipleExposureAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  exposureQuery: v.optional(
                    v.pipe(
                      v.strictObject({
                        id: v.pipe(
                          v.string(),
                          v.description("The ID of one of the data source's assignment queries."),
                        ),
                        identifierType: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
                            ),
                          ),
                        ),
                      }),
                      v.description(
                        'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
                      ),
                    ),
                  ),
                  exposureQueryId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                }),
                lockdownConfig: v.strictObject({ mode: v.picklist(['none', 'locked']) }),
                requiresStartApproval: v.nullable(v.boolean()),
              }),
            ),
            v.description(
              'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
            ),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                startDate: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
                  ),
                ),
                endDate: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". Rule is disabled at this time.',
                  ),
                ),
              }),
            ),
            v.description(
              'Simple start/end date window. For force/rollout rules this creates a standalone ramp action; for experiment-ref/safe-rollout rules this sets legacy schedule fields on the rule. Mutually exclusive with `rampSchedule`.',
            ),
          ),
        ),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        skipHooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        allowUnscopedRules: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2FeaturesIdRevisionsVersionRulesRuleId: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        ruleId: v.string(),
        skipSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `ignoreWarnings` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        rule: v.partial(
          v.strictObject({
            description: v.pipe(
              v.string(),
              v.description('Short note on why the rule exists (e.g. `Beta testers only`).'),
            ),
            enabled: v.boolean(),
            condition: v.string(),
            savedGroups: v.array(
              v.strictObject({
                match: v.picklist(['all', 'none', 'any']),
                ids: v.array(v.string()),
              }),
            ),
            prerequisites: v.array(v.strictObject({ id: v.string(), condition: v.string() })),
            type: v.picklist(['force', 'rollout', 'experiment-ref', 'safe-rollout']),
            value: v.string(),
            config: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Force/rollout rules only. Key of a config to back the value (or null to detach). When set, `value` is a JSON override patch merged on top of the config. Omit to leave the existing config backing unchanged.',
              ),
            ),
            sparse: v.boolean(),
            coverage: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
            hashAttribute: v.string(),
            fallbackAttribute: v.string(),
            seed: v.string(),
            hashVersion: v.union([v.literal(1), v.literal(2)]),
            experimentId: v.string(),
            variations: v.array(
              v.strictObject({
                variationId: v.string(),
                value: v.string(),
                config: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Key of a config to back this variation value (or null to detach). When set, `value` is a JSON override patch merged on top of the config.',
                    ),
                  ),
                ),
              }),
            ),
            controlValue: v.string(),
            variationValue: v.string(),
            allEnvironments: v.pipe(
              v.boolean(),
              v.description('Omit both scope fields to keep the current scope.'),
            ),
            environments: v.pipe(
              v.array(v.string()),
              v.description(
                'Environment IDs the rule applies to. Ignored when allEnvironments is true.',
              ),
            ),
          }),
        ),
        rampSchedule: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                name: v.string(),
                templateId: v.string(),
                startActions: v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                        hashAttribute: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                          ),
                        ),
                        seed: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Hash seed for a promoted force rule. Defaults to the rule id.',
                          ),
                        ),
                        hashVersion: v.pipe(
                          v.union([v.union([v.literal(1), v.literal(2)]), v.null()]),
                          v.description(
                            'Hash algorithm version for a promoted force rule. Defaults to 2.',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                steps: v.array(
                  v.strictObject({
                    interval: v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                    actions: v.optional(
                      v.array(
                        v.strictObject({
                          targetType: v.optional(v.literal('feature-rule')),
                          targetId: v.optional(v.string()),
                          patch: v.partial(
                            v.strictObject({
                              ruleId: v.string(),
                              coverage: v.pipe(
                                v.union([
                                  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                                  v.null(),
                                ]),
                                v.description(
                                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                ),
                              ),
                              condition: v.nullable(v.string()),
                              savedGroups: v.union([
                                v.array(
                                  v.strictObject({
                                    match: v.picklist(['all', 'none', 'any']),
                                    ids: v.array(v.string()),
                                  }),
                                ),
                                v.null(),
                              ]),
                              prerequisites: v.union([
                                v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                                v.null(),
                              ]),
                              allEnvironments: v.nullable(v.boolean()),
                              environments: v.union([v.array(v.string()), v.null()]),
                              force: v.pipe(
                                v.any(),
                                v.description(
                                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                ),
                              ),
                              enabled: v.nullable(v.boolean()),
                            }),
                          ),
                        }),
                      ),
                    ),
                    approvalNotes: v.optional(v.nullable(v.string())),
                    monitored: v.optional(v.boolean()),
                    holdConditions: v.optional(
                      v.partial(
                        v.strictObject({
                          minSampleSize: v.pipe(v.number(), v.integer(), v.gtValue(0)),
                          requiresApproval: v.boolean(),
                        }),
                      ),
                    ),
                  }),
                ),
                endActions: v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                      }),
                    ),
                  }),
                ),
                startDate: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                  ),
                ),
                cutoffDate: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                  ),
                ),
                monitoringConfig: v.strictObject({
                  datasourceId: v.string(),
                  guardrailMetricIds: v.pipe(v.array(v.string()), v.minLength(1)),
                  signalMetricIds: v.optional(v.array(v.string())),
                  updateScheduleMinutes: v.optional(
                    v.union([v.pipe(v.number(), v.minValue(10)), v.null()]),
                  ),
                  monitoringMode: v.optional(v.picklist(['auto', 'manual'])),
                  autoUpdate: v.optional(v.boolean()),
                  srmAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficGracePeriodHours: v.optional(
                    v.pipe(
                      v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                      v.description(
                        'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      ),
                    ),
                  ),
                  multipleExposureAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  exposureQuery: v.optional(
                    v.pipe(
                      v.strictObject({
                        id: v.pipe(
                          v.string(),
                          v.description("The ID of one of the data source's assignment queries."),
                        ),
                        identifierType: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
                            ),
                          ),
                        ),
                      }),
                      v.description(
                        'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
                      ),
                    ),
                  ),
                  exposureQueryId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                  ),
                }),
                lockdownConfig: v.strictObject({ mode: v.picklist(['none', 'locked']) }),
                requiresStartApproval: v.nullable(v.boolean()),
              }),
            ),
            v.description(
              'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
            ),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                startDate: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
                  ),
                ),
                endDate: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". Rule is disabled at this time.',
                  ),
                ),
              }),
            ),
            v.description(
              'Simple start/end date window. For force/rollout rules this manages a standalone ramp action; for experiment-ref/safe-rollout rules this updates legacy schedule fields on the rule. Mutually exclusive with `rampSchedule`.',
            ),
          ),
        ),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        skipHooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        allowUnscopedRules: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2FeaturesIdRevisionsVersionRulesRuleId: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        ruleId: v.string(),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionRulesReorder: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        ruleIds: v.array(v.string()),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2FeaturesIdRevisionsVersionRulesRuleIdRampSchedule: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        ruleId: v.string(),
        name: v.optional(v.string()),
        templateId: v.optional(v.string()),
        startActions: v.optional(
          v.array(
            v.strictObject({
              targetType: v.optional(v.literal('feature-rule')),
              targetId: v.optional(v.string()),
              patch: v.partial(
                v.strictObject({
                  ruleId: v.string(),
                  coverage: v.pipe(
                    v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                    v.description(
                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                    ),
                  ),
                  condition: v.nullable(v.string()),
                  savedGroups: v.union([
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                    v.null(),
                  ]),
                  prerequisites: v.union([
                    v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                    v.null(),
                  ]),
                  allEnvironments: v.nullable(v.boolean()),
                  environments: v.union([v.array(v.string()), v.null()]),
                  force: v.pipe(
                    v.any(),
                    v.description(
                      'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                    ),
                  ),
                  enabled: v.nullable(v.boolean()),
                  hashAttribute: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                    ),
                  ),
                  seed: v.pipe(
                    v.nullable(v.string()),
                    v.description('Hash seed for a promoted force rule. Defaults to the rule id.'),
                  ),
                  hashVersion: v.pipe(
                    v.union([v.union([v.literal(1), v.literal(2)]), v.null()]),
                    v.description(
                      'Hash algorithm version for a promoted force rule. Defaults to 2.',
                    ),
                  ),
                }),
              ),
            }),
          ),
        ),
        steps: v.optional(
          v.array(
            v.strictObject({
              interval: v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
              actions: v.optional(
                v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                      }),
                    ),
                  }),
                ),
              ),
              approvalNotes: v.optional(v.nullable(v.string())),
              monitored: v.optional(v.boolean()),
              holdConditions: v.optional(
                v.partial(
                  v.strictObject({
                    minSampleSize: v.pipe(v.number(), v.integer(), v.gtValue(0)),
                    requiresApproval: v.boolean(),
                  }),
                ),
              ),
            }),
          ),
        ),
        endActions: v.optional(
          v.array(
            v.strictObject({
              targetType: v.optional(v.literal('feature-rule')),
              targetId: v.optional(v.string()),
              patch: v.partial(
                v.strictObject({
                  ruleId: v.string(),
                  coverage: v.pipe(
                    v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                    v.description(
                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                    ),
                  ),
                  condition: v.nullable(v.string()),
                  savedGroups: v.union([
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                    v.null(),
                  ]),
                  prerequisites: v.union([
                    v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                    v.null(),
                  ]),
                  allEnvironments: v.nullable(v.boolean()),
                  environments: v.union([v.array(v.string()), v.null()]),
                  force: v.pipe(
                    v.any(),
                    v.description(
                      'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                    ),
                  ),
                  enabled: v.nullable(v.boolean()),
                }),
              ),
            }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
            ),
          ),
        ),
        cutoffDate: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
            ),
          ),
        ),
        monitoringConfig: v.optional(
          v.strictObject({
            datasourceId: v.string(),
            guardrailMetricIds: v.pipe(v.array(v.string()), v.minLength(1)),
            signalMetricIds: v.optional(v.array(v.string())),
            updateScheduleMinutes: v.optional(
              v.union([v.pipe(v.number(), v.minValue(10)), v.null()]),
            ),
            monitoringMode: v.optional(v.picklist(['auto', 'manual'])),
            autoUpdate: v.optional(v.boolean()),
            srmAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
            noTrafficAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
            noTrafficGracePeriodHours: v.optional(
              v.pipe(
                v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                v.description(
                  'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                ),
              ),
            ),
            multipleExposureAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
            exposureQuery: v.optional(
              v.pipe(
                v.strictObject({
                  id: v.pipe(
                    v.string(),
                    v.description("The ID of one of the data source's assignment queries."),
                  ),
                  identifierType: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
                      ),
                    ),
                  ),
                }),
                v.description(
                  'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
                ),
              ),
            ),
            exposureQueryId: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
                ),
                v.metadata({ deprecated: true }),
              ),
            ),
          }),
        ),
        lockdownConfig: v.optional(v.strictObject({ mode: v.picklist(['none', 'locked']) })),
        requiresStartApproval: v.optional(v.nullable(v.boolean())),
        environment: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
        startState: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                coverage: v.pipe(
                  v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                  v.description(
                    'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                  ),
                ),
                condition: v.nullable(v.string()),
                savedGroups: v.union([
                  v.array(
                    v.strictObject({
                      match: v.picklist(['all', 'none', 'any']),
                      ids: v.array(v.string()),
                    }),
                  ),
                  v.null(),
                ]),
                prerequisites: v.union([
                  v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                  v.null(),
                ]),
                allEnvironments: v.nullable(v.boolean()),
                environments: v.union([v.array(v.string()), v.null()]),
                force: v.pipe(
                  v.any(),
                  v.description(
                    'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                  ),
                ),
                enabled: v.nullable(v.boolean()),
                hashAttribute: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                  ),
                ),
                seed: v.pipe(
                  v.nullable(v.string()),
                  v.description('Hash seed for a promoted force rule. Defaults to the rule id.'),
                ),
                hashVersion: v.pipe(
                  v.union([v.union([v.literal(1), v.literal(2)]), v.null()]),
                  v.description('Hash algorithm version for a promoted force rule. Defaults to 2.'),
                ),
              }),
            ),
            v.description(
              "The rule state to roll back to (the rollback/jump-to-start anchor). Merged onto the rule's current state, so `{ \"coverage\": 0 }` keeps existing targeting but rolls back to 0%. Steps accumulate on it, and it is the only place a plan sets `hashAttribute` (plus optional `seed` and `hashVersion`), which a partial-coverage step on a force rule requires unless the rule has one. On create, omitting it infers the anchor from the rule's current coverage (and returns a warning if that isn't 0%); on update of a live schedule, omitting it leaves the existing anchor unchanged.",
            ),
          ),
        ),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        revision: FeatureRevisionV2Schema,
        warnings: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Non-fatal advisories about how the request was interpreted.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2FeaturesIdRevisionsVersionRulesRuleIdRampSchedule: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.union([v.pipe(v.number(), v.integer()), v.literal('new')]),
        ruleId: v.string(),
        revisionTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        revisionComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionRequestReview: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer()),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Markdown. What changed and why, for reviewers. Replaces the draft's comment; leaving it out clears it.",
            ),
          ),
        ),
        autoPublishOnApproval: v.optional(v.boolean()),
        scheduledPublishAt: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        scheduledPublishLockEdits: v.optional(v.boolean()),
        scheduledPublishLockOthers: v.optional(v.boolean()),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionSchedulePublish: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer()),
        scheduledPublishAt: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            'When to publish, as an RFC3339 timestamp (e.g. `2026-01-31T09:00:00Z` or `2026-01-31T02:00:00-07:00`), or `null` to cancel a pending schedule.',
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        skipSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        skipHooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        lockEdits: v.optional(v.boolean()),
        lockOthers: v.optional(v.boolean()),
        bypassApproval: v.optional(v.boolean()),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionSubmitReview: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer()),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description('Markdown. Why you approved, requested changes or commented.'),
          ),
        ),
        action: v.optional(
          v.pipe(
            v.picklist(['approve', 'request-changes', 'comment']),
            v.description(
              "`approve`, `request-changes` or `comment`. Defaults to `comment`, which doesn't change whether the draft is approved.",
            ),
          ),
        ),
        skipAutoPublish: v.optional(v.boolean()),
      }),
    )
    .output(
      v.strictObject({ revision: FeatureRevisionV2Schema, autoPublished: v.optional(v.boolean()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionRecallReview: t.procedure
    .input(v.object({ id: v.string(), version: v.pipe(v.number(), v.integer()) }))
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionUndoReview: t.procedure
    .input(v.object({ id: v.string(), version: v.pipe(v.number(), v.integer()) }))
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FeaturesIdRevisionsVersionLog: t.procedure
    .input(v.object({ id: v.string(), version: v.pipe(v.number(), v.integer()) }))
    .output(v.strictObject({ log: v.array(LogSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2FeaturesIdRevisionsVersionLogLogId: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer()),
        logId: v.string(),
        comment: v.pipe(
          v.string(),
          v.description('New comment text. Replaces existing comment text.'),
        ),
      }),
    )
    .output(v.strictObject({ status: v.literal(200) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2FeaturesIdRevisionsVersionLogLogId: t.procedure
    .input(
      v.object({ id: v.string(), version: v.pipe(v.number(), v.integer()), logId: v.string() }),
    )
    .output(v.strictObject({ status: v.literal(200) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FeaturesIdRevisionsVersionMergeStatus: t.procedure
    .input(v.object({ id: v.string(), version: v.pipe(v.number(), v.integer()) }))
    .output(
      v.strictObject({
        success: v.boolean(),
        liveVersion: v.pipe(
          v.number(),
          v.description(
            'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
          ),
        ),
        draftDateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
          ),
        ),
        conflicts: v.array(ConflictsSchema),
        result: v.optional(
          v.partial(
            v.strictObject({
              defaultValue: v.string(),
              rules: v.array(v.any()),
              environmentsEnabled: v.record(v.string(), v.boolean()),
              prerequisites: v.array(v.strictObject({ id: v.string(), condition: v.string() })),
              archived: v.boolean(),
              metadata: v.pipe(
                v.partial(v.looseObject({ releaseType: v.string(), riskLevel: v.string() })),
                v.check((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      ['releaseType', 'riskLevel'].includes(key) ||
                      v.safeParse(v.any(), value).success,
                  ),
                ),
              ),
              holdout: v.union([v.strictObject({ id: v.string(), value: v.string() }), v.null()]),
            }),
          ),
        ),
        rebaseRequired: v.pipe(
          v.boolean(),
          v.description(
            'Whether the draft must be rebased before it can be published. This is true when the merge has conflicts, or when the organization requires rebasing and the draft or its approval is out of date. If there are no conflicts, a caller with Bypass draft approvals access can send `ignoreWarnings: true` to force-publish instead.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionRebasePreview: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer()),
        conflictResolutions: v.optional(
          v.pipe(
            v.record(v.string(), v.picklist(['overwrite', 'discard'])),
            v.description(
              "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
            ),
          ),
        ),
        expectedLiveVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
            ),
          ),
        ),
        expectedDraftDateUpdated: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        success: v.boolean(),
        liveVersion: v.pipe(
          v.number(),
          v.description(
            'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
          ),
        ),
        draftDateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
          ),
        ),
        conflicts: v.array(ConflictsSchema),
        result: v.optional(
          v.partial(
            v.strictObject({
              defaultValue: v.string(),
              rules: v.array(v.any()),
              environmentsEnabled: v.record(v.string(), v.boolean()),
              prerequisites: v.array(v.strictObject({ id: v.string(), condition: v.string() })),
              archived: v.boolean(),
              metadata: v.pipe(
                v.partial(v.looseObject({ releaseType: v.string(), riskLevel: v.string() })),
                v.check((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      ['releaseType', 'riskLevel'].includes(key) ||
                      v.safeParse(v.any(), value).success,
                  ),
                ),
              ),
              holdout: v.union([v.strictObject({ id: v.string(), value: v.string() }), v.null()]),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionRebase: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer()),
        conflictResolutions: v.optional(
          v.pipe(
            v.record(v.string(), v.picklist(['overwrite', 'discard'])),
            v.description(
              "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
            ),
          ),
        ),
        expectedLiveVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
            ),
          ),
        ),
        expectedDraftDateUpdated: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
            ),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionPublish: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer()),
        skipSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated — pass `ignoreWarnings` in the request body instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Note recorded in the audit log for this publish. Also becomes the draft's comment if the draft has none; otherwise the existing draft comment is kept.",
            ),
          ),
        ),
        bypassApproval: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Deprecated and ignored. Approval is bypassed automatically when the caller has Bypass draft approvals access for this resource or when the organization enables the REST API approval bypass. Otherwise, the revision must be approved before it can be published.',
            ),
          ),
        ),
        skipHooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        revision: FeatureRevisionV2Schema,
        bypassedGates: v.optional(
          v.pipe(
            v.array(BypassedGatesSchema),
            v.description(
              "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionDiscard: t.procedure
    .input(v.object({ id: v.string(), version: v.pipe(v.number(), v.integer()) }))
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionReopen: t.procedure
    .input(v.object({ id: v.string(), version: v.pipe(v.number(), v.integer()) }))
    .output(v.strictObject({ revision: FeatureRevisionV2Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FeaturesIdRevisionsVersionRevert: t.procedure
    .input(
      v.object({
        id: v.string(),
        version: v.pipe(v.number(), v.integer()),
        strategy: v.optional(v.picklist(['draft', 'publish'])),
        comment: v.optional(
          v.pipe(v.string(), v.description('Markdown. What changed and why, for reviewers.')),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('Short draft title (e.g. `Enable for beta testers`).')),
        ),
        ignoreWarnings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        skipSchemaValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
        skipHooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        revision: FeatureRevisionV2Schema,
        bypassedGates: v.optional(
          v.pipe(
            v.array(BypassedGatesSchema),
            v.description(
              "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Dashboards: t.procedure
    .input(
      v.strictObject({
        title: v.pipe(v.string(), v.description('The display name of the Dashboard')),
        editLevel: v.pipe(
          v.picklist(['published', 'private']),
          v.description(
            'Dashboards that are "published" are editable by organization members with appropriate permissions',
          ),
        ),
        shareLevel: v.pipe(
          v.picklist(['published', 'private']),
          v.description(
            'General Dashboards only. Dashboards that are "published" are viewable by organization members with appropriate permissions',
          ),
        ),
        enableAutoUpdates: v.pipe(
          v.boolean(),
          v.description('If enabled for a General Dashboard, also requires an updateSchedule'),
        ),
        updateSchedule: v.optional(
          v.pipe(
            v.union([
              v.strictObject({ type: v.literal('stale'), hours: v.number() }),
              v.strictObject({ type: v.literal('cron'), cron: v.string() }),
            ]),
            v.description(
              'General Dashboards only. Experiment Dashboards update based on the parent experiment instead',
            ),
          ),
        ),
        experimentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The parent experiment for an Experiment Dashboard, or undefined for a general dashboard',
            ),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "General Dashboards only, Experiment Dashboards use the experiment's projects",
            ),
          ),
        ),
        globalControls: v.optional(
          v.partial(
            v.strictObject({
              dateRange: v.strictObject({
                predefined: v.picklist([
                  'today',
                  'yesterday',
                  'last7Days',
                  'last30Days',
                  'last90Days',
                  'last12Months',
                  'lastCalendarYear',
                  'customLookback',
                  'customDateRange',
                ]),
                lookbackValue: v.optional(v.nullable(v.number())),
                lookbackUnit: v.optional(
                  v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                ),
                startDate: v.optional(v.nullable(v.string())),
                endDate: v.optional(v.nullable(v.string())),
              }),
              dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
              projects: v.array(v.string()),
              experimentSearchString: v.string(),
            }),
          ),
        ),
        comparison: v.optional(
          v.pipe(
            v.strictObject({
              enabled: v.boolean(),
              mode: v.optional(
                v.picklist([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ]),
              ),
              previousTimeFrame: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
            }),
            v.description(
              'Dashboard-wide compare-to-previous-period. Takes precedence over any per-block comparison.',
            ),
          ),
        ),
        blocks: v.array(
          v.union([
            v.strictObject({
              type: v.literal('markdown'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              content: v.string(),
            }),
            v.strictObject({
              type: v.literal('experiment-metadata'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              experimentId: v.string(),
              showDescription: v.boolean(),
              showHypothesis: v.boolean(),
              showVariationImages: v.boolean(),
              variationIds: v.optional(v.array(v.string())),
            }),
            v.strictObject({
              type: v.literal('experiment-metric'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.string(),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              experimentId: v.string(),
              metricIds: v.array(v.string()),
              variationIds: v.array(v.string()),
              baselineRow: v.number(),
              differenceType: v.picklist(['absolute', 'relative', 'scaled']),
              columnsFilter: v.array(
                v.picklist([
                  'Metric & Variation Names',
                  'Baseline Average',
                  'Variation Averages',
                  'Chance to Win',
                  'CI Graph',
                  'Lift',
                ]),
              ),
              sliceTagsFilter: v.array(v.string()),
              metricTagFilter: v.array(v.string()),
              sortBy: v.union([
                v.picklist(['metrics', 'metricTags', 'significance', 'change']),
                v.null(),
              ]),
              sortDirection: v.union([v.picklist(['asc', 'desc']), v.null()]),
            }),
            v.strictObject({
              type: v.literal('metric-experiments'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              metricId: v.string(),
              projects: v.array(v.string()),
              experimentSearchString: v.string(),
              differenceType: v.picklist(['absolute', 'relative', 'scaled']),
              bandits: v.boolean(),
              startDateRange: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
              endDateRange: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
              columns: v.optional(
                v.array(v.strictObject({ id: v.string(), visible: v.boolean() })),
              ),
              globalControlSettings: v.optional(
                v.partial(
                  v.strictObject({
                    dateRange: v.boolean(),
                    projects: v.boolean(),
                    experimentSearchString: v.boolean(),
                  }),
                ),
              ),
            }),
            v.strictObject({
              type: v.literal('experiments-scaled-impact'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              dateRange: v.strictObject({
                predefined: v.picklist([
                  'today',
                  'yesterday',
                  'last7Days',
                  'last30Days',
                  'last90Days',
                  'last12Months',
                  'lastCalendarYear',
                  'customLookback',
                  'customDateRange',
                ]),
                lookbackValue: v.optional(v.nullable(v.number())),
                lookbackUnit: v.optional(
                  v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                ),
                startDate: v.optional(v.nullable(v.string())),
                endDate: v.optional(v.nullable(v.string())),
              }),
              projects: v.array(v.string()),
              experimentSearchString: v.optional(v.string()),
              comparison: v.optional(
                v.strictObject({
                  enabled: v.boolean(),
                  mode: v.optional(
                    v.picklist([
                      'previousPeriod',
                      'previousPeriodMatchDayOfWeek',
                      'previousYear',
                      'previousYearMatchDayOfWeek',
                      'custom',
                    ]),
                  ),
                  previousTimeFrame: v.optional(
                    v.strictObject({
                      predefined: v.picklist([
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ]),
                      lookbackValue: v.optional(v.nullable(v.number())),
                      lookbackUnit: v.optional(
                        v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                      ),
                      startDate: v.optional(v.nullable(v.string())),
                      endDate: v.optional(v.nullable(v.string())),
                    }),
                  ),
                }),
              ),
              globalControlSettings: v.optional(
                v.partial(
                  v.strictObject({
                    dateRange: v.boolean(),
                    projects: v.boolean(),
                    experimentSearchString: v.boolean(),
                  }),
                ),
              ),
              metricId: v.string(),
            }),
            v.strictObject({
              type: v.literal('experiments-win-rate'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              dateRange: v.strictObject({
                predefined: v.picklist([
                  'today',
                  'yesterday',
                  'last7Days',
                  'last30Days',
                  'last90Days',
                  'last12Months',
                  'lastCalendarYear',
                  'customLookback',
                  'customDateRange',
                ]),
                lookbackValue: v.optional(v.nullable(v.number())),
                lookbackUnit: v.optional(
                  v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                ),
                startDate: v.optional(v.nullable(v.string())),
                endDate: v.optional(v.nullable(v.string())),
              }),
              projects: v.array(v.string()),
              experimentSearchString: v.optional(v.string()),
              comparison: v.optional(
                v.strictObject({
                  enabled: v.boolean(),
                  mode: v.optional(
                    v.picklist([
                      'previousPeriod',
                      'previousPeriodMatchDayOfWeek',
                      'previousYear',
                      'previousYearMatchDayOfWeek',
                      'custom',
                    ]),
                  ),
                  previousTimeFrame: v.optional(
                    v.strictObject({
                      predefined: v.picklist([
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ]),
                      lookbackValue: v.optional(v.nullable(v.number())),
                      lookbackUnit: v.optional(
                        v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                      ),
                      startDate: v.optional(v.nullable(v.string())),
                      endDate: v.optional(v.nullable(v.string())),
                    }),
                  ),
                }),
              ),
              globalControlSettings: v.optional(
                v.partial(
                  v.strictObject({
                    dateRange: v.boolean(),
                    projects: v.boolean(),
                    experimentSearchString: v.boolean(),
                  }),
                ),
              ),
              showProjectBreakdown: v.boolean(),
            }),
            v.strictObject({
              type: v.literal('experiments-status'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              dateRange: v.strictObject({
                predefined: v.picklist([
                  'today',
                  'yesterday',
                  'last7Days',
                  'last30Days',
                  'last90Days',
                  'last12Months',
                  'lastCalendarYear',
                  'customLookback',
                  'customDateRange',
                ]),
                lookbackValue: v.optional(v.nullable(v.number())),
                lookbackUnit: v.optional(
                  v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                ),
                startDate: v.optional(v.nullable(v.string())),
                endDate: v.optional(v.nullable(v.string())),
              }),
              projects: v.array(v.string()),
              experimentSearchString: v.optional(v.string()),
              comparison: v.optional(
                v.strictObject({
                  enabled: v.boolean(),
                  mode: v.optional(
                    v.picklist([
                      'previousPeriod',
                      'previousPeriodMatchDayOfWeek',
                      'previousYear',
                      'previousYearMatchDayOfWeek',
                      'custom',
                    ]),
                  ),
                  previousTimeFrame: v.optional(
                    v.strictObject({
                      predefined: v.picklist([
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ]),
                      lookbackValue: v.optional(v.nullable(v.number())),
                      lookbackUnit: v.optional(
                        v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                      ),
                      startDate: v.optional(v.nullable(v.string())),
                      endDate: v.optional(v.nullable(v.string())),
                    }),
                  ),
                }),
              ),
              globalControlSettings: v.optional(
                v.partial(
                  v.strictObject({
                    dateRange: v.boolean(),
                    projects: v.boolean(),
                    experimentSearchString: v.boolean(),
                  }),
                ),
              ),
              dateGranularity: v.optional(
                v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
              ),
            }),
            v.strictObject({
              type: v.literal('experiment-dimension'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.string(),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              experimentId: v.string(),
              dimensionId: v.string(),
              dimensionValues: v.array(v.string()),
              metricIds: v.array(v.string()),
              variationIds: v.array(v.string()),
              baselineRow: v.number(),
              differenceType: v.picklist(['absolute', 'relative', 'scaled']),
              columnsFilter: v.array(
                v.picklist([
                  'Metric & Variation Names',
                  'Baseline Average',
                  'Variation Averages',
                  'Chance to Win',
                  'CI Graph',
                  'Lift',
                ]),
              ),
              metricTagFilter: v.array(v.string()),
              sortBy: v.union([
                v.picklist(['metrics', 'metricTags', 'significance', 'change']),
                v.null(),
              ]),
              sortDirection: v.union([v.picklist(['asc', 'desc']), v.null()]),
            }),
            v.strictObject({
              type: v.literal('experiment-time-series'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.string(),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              experimentId: v.string(),
              metricId: v.optional(v.string()),
              metricIds: v.array(v.string()),
              variationIds: v.array(v.string()),
              differenceType: v.picklist(['absolute', 'relative', 'scaled']),
              sliceTagsFilter: v.array(v.string()),
              metricTagFilter: v.array(v.string()),
              sortBy: v.union([
                v.picklist(['metrics', 'metricTags', 'significance', 'change']),
                v.null(),
              ]),
              sortDirection: v.union([v.picklist(['asc', 'desc']), v.null()]),
            }),
            v.strictObject({
              type: v.literal('experiment-traffic'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              experimentId: v.string(),
              showTable: v.boolean(),
              showTimeseries: v.boolean(),
            }),
            v.strictObject({
              type: v.literal('sql-explorer'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              savedQueryId: v.string(),
              dataVizConfigIndex: v.optional(v.number()),
              blockConfig: v.array(v.string()),
            }),
            v.strictObject({
              type: v.literal('metric-explorer'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              factMetricId: v.string(),
              visualizationType: v.picklist(['histogram', 'bigNumber', 'timeseries']),
              valueType: v.picklist(['avg', 'sum']),
              metricAnalysisId: v.string(),
              comparison: v.optional(
                v.strictObject({
                  enabled: v.boolean(),
                  mode: v.optional(
                    v.picklist([
                      'previousPeriod',
                      'previousPeriodMatchDayOfWeek',
                      'previousYear',
                      'previousYearMatchDayOfWeek',
                      'custom',
                    ]),
                  ),
                  previousTimeFrame: v.optional(
                    v.strictObject({
                      predefined: v.picklist([
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ]),
                      lookbackValue: v.optional(v.nullable(v.number())),
                      lookbackUnit: v.optional(
                        v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                      ),
                      startDate: v.optional(v.nullable(v.string())),
                      endDate: v.optional(v.nullable(v.string())),
                    }),
                  ),
                }),
              ),
              comparisonMetricAnalysisId: v.optional(v.string()),
              analysisSettings: v.strictObject({
                userIdType: v.string(),
                lookbackDays: v.number(),
                populationType: v.picklist([
                  'metric',
                  'factTable',
                  'exposureQuery',
                  'population',
                  'segment',
                ]),
                populationId: v.nullable(v.string()),
                additionalNumeratorFilters: v.optional(v.array(v.string())),
                additionalDenominatorFilters: v.optional(v.array(v.string())),
                startDate: v.string(),
                endDate: v.string(),
              }),
            }),
            v.strictObject({
              type: v.literal('metric-exploration'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              comparison: v.optional(
                v.strictObject({
                  enabled: v.boolean(),
                  mode: v.optional(
                    v.picklist([
                      'previousPeriod',
                      'previousPeriodMatchDayOfWeek',
                      'previousYear',
                      'previousYearMatchDayOfWeek',
                      'custom',
                    ]),
                  ),
                  previousTimeFrame: v.optional(
                    v.strictObject({
                      predefined: v.picklist([
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ]),
                      lookbackValue: v.optional(v.nullable(v.number())),
                      lookbackUnit: v.optional(
                        v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                      ),
                      startDate: v.optional(v.nullable(v.string())),
                      endDate: v.optional(v.nullable(v.string())),
                    }),
                  ),
                }),
              ),
              comparisonExplorerAnalysisId: v.optional(v.string()),
              globalControlSettings: v.optional(
                v.partial(v.strictObject({ dateRange: v.boolean() })),
              ),
              config: v.strictObject({
                datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
                dimensions: v.array(
                  v.union([
                    v.strictObject({
                      dimensionType: v.literal('date'),
                      column: v.nullable(v.string()),
                      dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('dynamic'),
                      column: v.nullable(v.string()),
                      maxValues: v.number(),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('static'),
                      column: v.string(),
                      values: v.array(v.string()),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('slice'),
                      slices: v.array(
                        v.strictObject({
                          name: v.string(),
                          filters: v.array(
                            v.strictObject({
                              operator: v.picklist([
                                '=',
                                '!=',
                                '<',
                                '<=',
                                '>',
                                '>=',
                                'between',
                                'not_between',
                                'in',
                                'not_in',
                                'contains',
                                'not_contains',
                                'matches_pattern',
                                'not_matches_pattern',
                                'starts_with',
                                'ends_with',
                                'is_null',
                                'not_null',
                                'is_true',
                                'is_false',
                                'sql_expr',
                                'saved_filter',
                              ]),
                              column: v.optional(v.string()),
                              values: v.optional(v.array(v.string())),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                ),
                chartType: v.picklist([
                  'line',
                  'area',
                  'timeseries-table',
                  'table',
                  'bar',
                  'stackedBar',
                  'horizontalBar',
                  'stackedHorizontalBar',
                  'bigNumber',
                  'rawTable',
                ]),
                dateRange: v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
                showAs: v.optional(
                  v.pipe(
                    v.picklist([
                      'total',
                      'per_unit',
                      'percent_of_population',
                      'per_population_member',
                    ]),
                    v.description('Deprecated: use `showAs` on each metric value.'),
                    v.metadata({ deprecated: true }),
                  ),
                ),
                chartSettings: v.optional(
                  v.partial(
                    v.strictObject({
                      categoryAxisLabel: v.string(),
                      valueAxisLabel: v.string(),
                      anchorYAxisToZero: v.pipe(
                        v.boolean(),
                        v.description(
                          'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        ),
                      ),
                      separateValueCharts: v.pipe(
                        v.boolean(),
                        v.description(
                          'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        ),
                      ),
                    }),
                  ),
                ),
                type: v.literal('metric'),
                dataset: v.strictObject({
                  type: v.literal('metric'),
                  values: v.array(
                    v.strictObject({
                      name: v.string(),
                      rowFilters: v.array(
                        v.strictObject({
                          operator: v.picklist([
                            '=',
                            '!=',
                            '<',
                            '<=',
                            '>',
                            '>=',
                            'between',
                            'not_between',
                            'in',
                            'not_in',
                            'contains',
                            'not_contains',
                            'matches_pattern',
                            'not_matches_pattern',
                            'starts_with',
                            'ends_with',
                            'is_null',
                            'not_null',
                            'is_true',
                            'is_false',
                            'sql_expr',
                            'saved_filter',
                          ]),
                          column: v.optional(v.string()),
                          values: v.optional(v.array(v.string())),
                        }),
                      ),
                      type: v.literal('metric'),
                      metricId: v.string(),
                      unit: v.nullable(v.string()),
                      denominatorUnit: v.nullable(v.string()),
                      showAs: v.optional(
                        v.pipe(
                          v.picklist([
                            'total',
                            'per_unit',
                            'percent_of_population',
                            'per_population_member',
                          ]),
                          v.description(
                            "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                          ),
                        ),
                      ),
                    }),
                  ),
                  population: v.optional(
                    v.pipe(
                      ExplorationPopulationSchema,
                      v.description(
                        "**Beta** — this field is new and may change in backwards-incompatible ways. A saved Population applied to every metric in the request. Only proportion and mean metrics on the Population's Fact Table are supported, and mean metrics can't use percentile capping; the request is rejected if any metric is incompatible.",
                      ),
                    ),
                  ),
                }),
              }),
              explorerAnalysisId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                  ),
                ),
              ),
            }),
            v.strictObject({
              type: v.literal('fact-table-exploration'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              comparison: v.optional(
                v.strictObject({
                  enabled: v.boolean(),
                  mode: v.optional(
                    v.picklist([
                      'previousPeriod',
                      'previousPeriodMatchDayOfWeek',
                      'previousYear',
                      'previousYearMatchDayOfWeek',
                      'custom',
                    ]),
                  ),
                  previousTimeFrame: v.optional(
                    v.strictObject({
                      predefined: v.picklist([
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ]),
                      lookbackValue: v.optional(v.nullable(v.number())),
                      lookbackUnit: v.optional(
                        v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                      ),
                      startDate: v.optional(v.nullable(v.string())),
                      endDate: v.optional(v.nullable(v.string())),
                    }),
                  ),
                }),
              ),
              comparisonExplorerAnalysisId: v.optional(v.string()),
              globalControlSettings: v.optional(
                v.partial(v.strictObject({ dateRange: v.boolean() })),
              ),
              config: v.strictObject({
                datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
                dimensions: v.array(
                  v.union([
                    v.strictObject({
                      dimensionType: v.literal('date'),
                      column: v.nullable(v.string()),
                      dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('dynamic'),
                      column: v.nullable(v.string()),
                      maxValues: v.number(),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('static'),
                      column: v.string(),
                      values: v.array(v.string()),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('slice'),
                      slices: v.array(
                        v.strictObject({
                          name: v.string(),
                          filters: v.array(
                            v.strictObject({
                              operator: v.picklist([
                                '=',
                                '!=',
                                '<',
                                '<=',
                                '>',
                                '>=',
                                'between',
                                'not_between',
                                'in',
                                'not_in',
                                'contains',
                                'not_contains',
                                'matches_pattern',
                                'not_matches_pattern',
                                'starts_with',
                                'ends_with',
                                'is_null',
                                'not_null',
                                'is_true',
                                'is_false',
                                'sql_expr',
                                'saved_filter',
                              ]),
                              column: v.optional(v.string()),
                              values: v.optional(v.array(v.string())),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                ),
                chartType: v.picklist([
                  'line',
                  'area',
                  'timeseries-table',
                  'table',
                  'bar',
                  'stackedBar',
                  'horizontalBar',
                  'stackedHorizontalBar',
                  'bigNumber',
                  'rawTable',
                ]),
                dateRange: v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
                showAs: v.optional(
                  v.pipe(
                    v.picklist([
                      'total',
                      'per_unit',
                      'percent_of_population',
                      'per_population_member',
                    ]),
                    v.description('Deprecated: use `showAs` on each metric value.'),
                    v.metadata({ deprecated: true }),
                  ),
                ),
                chartSettings: v.optional(
                  v.partial(
                    v.strictObject({
                      categoryAxisLabel: v.string(),
                      valueAxisLabel: v.string(),
                      anchorYAxisToZero: v.pipe(
                        v.boolean(),
                        v.description(
                          'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        ),
                      ),
                      separateValueCharts: v.pipe(
                        v.boolean(),
                        v.description(
                          'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        ),
                      ),
                    }),
                  ),
                ),
                type: v.literal('fact_table'),
                dataset: v.strictObject({
                  type: v.literal('fact_table'),
                  factTableId: v.nullable(v.string()),
                  values: v.array(
                    v.strictObject({
                      name: v.string(),
                      rowFilters: v.array(
                        v.strictObject({
                          operator: v.picklist([
                            '=',
                            '!=',
                            '<',
                            '<=',
                            '>',
                            '>=',
                            'between',
                            'not_between',
                            'in',
                            'not_in',
                            'contains',
                            'not_contains',
                            'matches_pattern',
                            'not_matches_pattern',
                            'starts_with',
                            'ends_with',
                            'is_null',
                            'not_null',
                            'is_true',
                            'is_false',
                            'sql_expr',
                            'saved_filter',
                          ]),
                          column: v.optional(v.string()),
                          values: v.optional(v.array(v.string())),
                        }),
                      ),
                      type: v.literal('fact_table'),
                      valueType: v.picklist(['unit_count', 'count', 'sum']),
                      valueColumn: v.nullable(v.string()),
                      unit: v.nullable(v.string()),
                    }),
                  ),
                }),
              }),
              explorerAnalysisId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                  ),
                ),
              ),
            }),
            v.strictObject({
              type: v.literal('data-source-exploration'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              comparison: v.optional(
                v.strictObject({
                  enabled: v.boolean(),
                  mode: v.optional(
                    v.picklist([
                      'previousPeriod',
                      'previousPeriodMatchDayOfWeek',
                      'previousYear',
                      'previousYearMatchDayOfWeek',
                      'custom',
                    ]),
                  ),
                  previousTimeFrame: v.optional(
                    v.strictObject({
                      predefined: v.picklist([
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ]),
                      lookbackValue: v.optional(v.nullable(v.number())),
                      lookbackUnit: v.optional(
                        v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                      ),
                      startDate: v.optional(v.nullable(v.string())),
                      endDate: v.optional(v.nullable(v.string())),
                    }),
                  ),
                }),
              ),
              comparisonExplorerAnalysisId: v.optional(v.string()),
              globalControlSettings: v.optional(
                v.partial(v.strictObject({ dateRange: v.boolean() })),
              ),
              config: v.strictObject({
                datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
                dimensions: v.array(
                  v.union([
                    v.strictObject({
                      dimensionType: v.literal('date'),
                      column: v.nullable(v.string()),
                      dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('dynamic'),
                      column: v.nullable(v.string()),
                      maxValues: v.number(),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('static'),
                      column: v.string(),
                      values: v.array(v.string()),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('slice'),
                      slices: v.array(
                        v.strictObject({
                          name: v.string(),
                          filters: v.array(
                            v.strictObject({
                              operator: v.picklist([
                                '=',
                                '!=',
                                '<',
                                '<=',
                                '>',
                                '>=',
                                'between',
                                'not_between',
                                'in',
                                'not_in',
                                'contains',
                                'not_contains',
                                'matches_pattern',
                                'not_matches_pattern',
                                'starts_with',
                                'ends_with',
                                'is_null',
                                'not_null',
                                'is_true',
                                'is_false',
                                'sql_expr',
                                'saved_filter',
                              ]),
                              column: v.optional(v.string()),
                              values: v.optional(v.array(v.string())),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                ),
                chartType: v.picklist([
                  'line',
                  'area',
                  'timeseries-table',
                  'table',
                  'bar',
                  'stackedBar',
                  'horizontalBar',
                  'stackedHorizontalBar',
                  'bigNumber',
                  'rawTable',
                ]),
                dateRange: v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
                showAs: v.optional(
                  v.pipe(
                    v.picklist([
                      'total',
                      'per_unit',
                      'percent_of_population',
                      'per_population_member',
                    ]),
                    v.description('Deprecated: use `showAs` on each metric value.'),
                    v.metadata({ deprecated: true }),
                  ),
                ),
                chartSettings: v.optional(
                  v.partial(
                    v.strictObject({
                      categoryAxisLabel: v.string(),
                      valueAxisLabel: v.string(),
                      anchorYAxisToZero: v.pipe(
                        v.boolean(),
                        v.description(
                          'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        ),
                      ),
                      separateValueCharts: v.pipe(
                        v.boolean(),
                        v.description(
                          'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        ),
                      ),
                    }),
                  ),
                ),
                type: v.literal('data_source'),
                dataset: v.strictObject({
                  type: v.literal('data_source'),
                  table: v.string(),
                  path: v.string(),
                  timestampColumn: v.string(),
                  columnTypes: v.record(
                    v.string(),
                    v.picklist(['string', 'number', 'date', 'boolean', 'other']),
                  ),
                  values: v.array(
                    v.strictObject({
                      name: v.string(),
                      rowFilters: v.array(
                        v.strictObject({
                          operator: v.picklist([
                            '=',
                            '!=',
                            '<',
                            '<=',
                            '>',
                            '>=',
                            'between',
                            'not_between',
                            'in',
                            'not_in',
                            'contains',
                            'not_contains',
                            'matches_pattern',
                            'not_matches_pattern',
                            'starts_with',
                            'ends_with',
                            'is_null',
                            'not_null',
                            'is_true',
                            'is_false',
                            'sql_expr',
                            'saved_filter',
                          ]),
                          column: v.optional(v.string()),
                          values: v.optional(v.array(v.string())),
                        }),
                      ),
                      type: v.literal('data_source'),
                      valueType: v.picklist(['unit_count', 'count', 'sum']),
                      valueColumn: v.nullable(v.string()),
                      unit: v.nullable(v.string()),
                    }),
                  ),
                }),
              }),
              explorerAnalysisId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                  ),
                ),
              ),
            }),
            v.strictObject({
              type: v.literal('funnel-exploration'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              comparison: v.optional(
                v.strictObject({
                  enabled: v.boolean(),
                  mode: v.optional(
                    v.picklist([
                      'previousPeriod',
                      'previousPeriodMatchDayOfWeek',
                      'previousYear',
                      'previousYearMatchDayOfWeek',
                      'custom',
                    ]),
                  ),
                  previousTimeFrame: v.optional(
                    v.strictObject({
                      predefined: v.picklist([
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ]),
                      lookbackValue: v.optional(v.nullable(v.number())),
                      lookbackUnit: v.optional(
                        v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                      ),
                      startDate: v.optional(v.nullable(v.string())),
                      endDate: v.optional(v.nullable(v.string())),
                    }),
                  ),
                }),
              ),
              comparisonExplorerAnalysisId: v.optional(v.string()),
              globalControlSettings: v.optional(
                v.partial(v.strictObject({ dateRange: v.boolean() })),
              ),
              config: v.strictObject({
                datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
                dimensions: v.array(
                  v.union([
                    v.strictObject({
                      dimensionType: v.literal('date'),
                      column: v.nullable(v.string()),
                      dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('dynamic'),
                      column: v.nullable(v.string()),
                      maxValues: v.number(),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('static'),
                      column: v.string(),
                      values: v.array(v.string()),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('slice'),
                      slices: v.array(
                        v.strictObject({
                          name: v.string(),
                          filters: v.array(
                            v.strictObject({
                              operator: v.picklist([
                                '=',
                                '!=',
                                '<',
                                '<=',
                                '>',
                                '>=',
                                'between',
                                'not_between',
                                'in',
                                'not_in',
                                'contains',
                                'not_contains',
                                'matches_pattern',
                                'not_matches_pattern',
                                'starts_with',
                                'ends_with',
                                'is_null',
                                'not_null',
                                'is_true',
                                'is_false',
                                'sql_expr',
                                'saved_filter',
                              ]),
                              column: v.optional(v.string()),
                              values: v.optional(v.array(v.string())),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                ),
                chartType: v.picklist([
                  'line',
                  'area',
                  'timeseries-table',
                  'table',
                  'bar',
                  'stackedBar',
                  'horizontalBar',
                  'stackedHorizontalBar',
                  'bigNumber',
                  'rawTable',
                ]),
                dateRange: v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
                showAs: v.optional(
                  v.pipe(
                    v.picklist([
                      'total',
                      'per_unit',
                      'percent_of_population',
                      'per_population_member',
                    ]),
                    v.description('Deprecated: use `showAs` on each metric value.'),
                    v.metadata({ deprecated: true }),
                  ),
                ),
                chartSettings: v.optional(
                  v.partial(
                    v.strictObject({
                      categoryAxisLabel: v.string(),
                      valueAxisLabel: v.string(),
                      anchorYAxisToZero: v.pipe(
                        v.boolean(),
                        v.description(
                          'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        ),
                      ),
                      separateValueCharts: v.pipe(
                        v.boolean(),
                        v.description(
                          'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        ),
                      ),
                    }),
                  ),
                ),
                type: v.literal('funnel'),
                dataset: v.strictObject({
                  type: v.literal('funnel'),
                  unit: v.nullable(v.string()),
                  steps: v.pipe(
                    v.array(
                      v.strictObject({
                        name: v.string(),
                        factTableId: v.string(),
                        rowFilters: v.array(
                          v.strictObject({
                            operator: v.picklist([
                              '=',
                              '!=',
                              '<',
                              '<=',
                              '>',
                              '>=',
                              'between',
                              'not_between',
                              'in',
                              'not_in',
                              'contains',
                              'not_contains',
                              'matches_pattern',
                              'not_matches_pattern',
                              'starts_with',
                              'ends_with',
                              'is_null',
                              'not_null',
                              'is_true',
                              'is_false',
                              'sql_expr',
                              'saved_filter',
                            ]),
                            column: v.optional(v.string()),
                            values: v.optional(v.array(v.string())),
                          }),
                        ),
                        optional: v.boolean(),
                        conversionWindow: v.optional(
                          v.union([
                            v.strictObject({
                              unit: v.picklist(['weeks', 'days', 'hours', 'minutes']),
                              value: v.pipe(v.number(), v.gtValue(0)),
                            }),
                            v.null(),
                          ]),
                        ),
                      }),
                    ),
                    v.maxLength(20),
                  ),
                  concurrencyWindowSeconds: v.optional(
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                  ),
                  yAxisScale: v.optional(v.picklist(['count', 'percent'])),
                }),
              }),
              linkedFunnelMetricId: v.optional(v.nullable(v.string())),
              explorerAnalysisId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                  ),
                ),
              ),
            }),
            v.strictObject({
              type: v.literal('sql-exploration'),
              title: v.string(),
              description: v.string(),
              snapshotId: v.optional(v.string()),
              layout: v.optional(
                v.strictObject({
                  x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                  y: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
                  h: v.pipe(v.number(), v.integer(), v.minValue(1)),
                  static: v.optional(v.boolean()),
                }),
              ),
              comparison: v.optional(
                v.strictObject({
                  enabled: v.boolean(),
                  mode: v.optional(
                    v.picklist([
                      'previousPeriod',
                      'previousPeriodMatchDayOfWeek',
                      'previousYear',
                      'previousYearMatchDayOfWeek',
                      'custom',
                    ]),
                  ),
                  previousTimeFrame: v.optional(
                    v.strictObject({
                      predefined: v.picklist([
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ]),
                      lookbackValue: v.optional(v.nullable(v.number())),
                      lookbackUnit: v.optional(
                        v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                      ),
                      startDate: v.optional(v.nullable(v.string())),
                      endDate: v.optional(v.nullable(v.string())),
                    }),
                  ),
                }),
              ),
              comparisonExplorerAnalysisId: v.optional(v.string()),
              globalControlSettings: v.optional(
                v.partial(v.strictObject({ dateRange: v.boolean() })),
              ),
              config: v.strictObject({
                datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
                dimensions: v.array(
                  v.union([
                    v.strictObject({
                      dimensionType: v.literal('date'),
                      column: v.nullable(v.string()),
                      dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('dynamic'),
                      column: v.nullable(v.string()),
                      maxValues: v.number(),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('static'),
                      column: v.string(),
                      values: v.array(v.string()),
                    }),
                    v.strictObject({
                      dimensionType: v.literal('slice'),
                      slices: v.array(
                        v.strictObject({
                          name: v.string(),
                          filters: v.array(
                            v.strictObject({
                              operator: v.picklist([
                                '=',
                                '!=',
                                '<',
                                '<=',
                                '>',
                                '>=',
                                'between',
                                'not_between',
                                'in',
                                'not_in',
                                'contains',
                                'not_contains',
                                'matches_pattern',
                                'not_matches_pattern',
                                'starts_with',
                                'ends_with',
                                'is_null',
                                'not_null',
                                'is_true',
                                'is_false',
                                'sql_expr',
                                'saved_filter',
                              ]),
                              column: v.optional(v.string()),
                              values: v.optional(v.array(v.string())),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
                ),
                chartType: v.picklist([
                  'line',
                  'area',
                  'timeseries-table',
                  'table',
                  'bar',
                  'stackedBar',
                  'horizontalBar',
                  'stackedHorizontalBar',
                  'bigNumber',
                  'rawTable',
                ]),
                dateRange: v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
                showAs: v.optional(
                  v.pipe(
                    v.picklist([
                      'total',
                      'per_unit',
                      'percent_of_population',
                      'per_population_member',
                    ]),
                    v.description('Deprecated: use `showAs` on each metric value.'),
                    v.metadata({ deprecated: true }),
                  ),
                ),
                chartSettings: v.optional(
                  v.partial(
                    v.strictObject({
                      categoryAxisLabel: v.string(),
                      valueAxisLabel: v.string(),
                      anchorYAxisToZero: v.pipe(
                        v.boolean(),
                        v.description(
                          'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        ),
                      ),
                      separateValueCharts: v.pipe(
                        v.boolean(),
                        v.description(
                          'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        ),
                      ),
                    }),
                  ),
                ),
                type: v.literal('sql'),
                dataset: v.strictObject({
                  type: v.literal('sql'),
                  sql: v.string(),
                  timestampColumn: v.nullable(v.string()),
                  columnTypes: v.record(
                    v.string(),
                    v.picklist(['string', 'number', 'date', 'boolean', 'other']),
                  ),
                  values: v.array(
                    v.strictObject({
                      name: v.string(),
                      rowFilters: v.array(
                        v.strictObject({
                          operator: v.picklist([
                            '=',
                            '!=',
                            '<',
                            '<=',
                            '>',
                            '>=',
                            'between',
                            'not_between',
                            'in',
                            'not_in',
                            'contains',
                            'not_contains',
                            'matches_pattern',
                            'not_matches_pattern',
                            'starts_with',
                            'ends_with',
                            'is_null',
                            'not_null',
                            'is_true',
                            'is_false',
                            'sql_expr',
                            'saved_filter',
                          ]),
                          column: v.optional(v.string()),
                          values: v.optional(v.array(v.string())),
                        }),
                      ),
                      type: v.literal('sql'),
                      valueType: v.picklist(['unit_count', 'count', 'sum']),
                      valueColumn: v.nullable(v.string()),
                      unit: v.nullable(v.string()),
                    }),
                  ),
                  hiddenColumns: v.optional(v.array(v.string())),
                }),
              }),
              explorerAnalysisId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                  ),
                ),
              ),
            }),
          ]),
        ),
        owner: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. Optional when authenticating with a Personal Access Token (PAT): when omitted, the owner defaults to the PAT's user. Required when authenticating with an organization secret API key (which has no associated user): omitting it fails with a 400. A private dashboard created with an organization secret API key can only be retrieved or updated using its owner's Personal Access Token (PAT).",
            ),
          ),
        ),
      }),
    )
    .output(v.strictObject({ dashboard: DashboardSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
