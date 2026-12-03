import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postGroupGroupIdAudit: oc
    .route({
      method: 'POST',
      path: '/group/{groupId}/audit',
      tags: ['Audit logs'],
      summary: 'Get group level audit logs',
    })
    .input(
      v.object({
        groupId: v.string(),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sortOrder: v.optional(v.string()),
        filters: v.optional(
          v.partial(
            v.object({
              email: v.pipe(
                v.string(),
                v.description(
                  "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                ),
              ),
              event: v.pipe(
                v.picklist([
                  'api.access',
                  'group.cloud_config.settings.edit',
                  'group.create',
                  'group.delete',
                  'group.edit',
                  'group.feature_flags.edit',
                  'group.notification_settings.edit',
                  'group.org.add',
                  'group.org.remove',
                  'group.policy.create',
                  'group.policy.delete',
                  'group.policy.edit',
                  'group.request_access_settings.edit',
                  'group.role.create',
                  'group.role.edit',
                  'group.service_account.create',
                  'group.service_account.delete',
                  'group.service_account.edit',
                  'group.settings.edit',
                  'group.settings.feature_flag.edit',
                  'group.sso.auth0_connection.create',
                  'group.sso.auth0_connection.edit',
                  'group.sso.create',
                  'group.sso.edit',
                  'group.tag.create',
                  'group.tag.delete',
                  'group.user.add',
                  'group.user.provision.accept',
                  'group.user.provision.create',
                  'group.user.provision.delete',
                  'group.user.remove',
                  'group.user.role.edit',
                ]),
                v.description(
                  'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                ),
              ),
              excludeEvent: v.pipe(
                v.picklist([
                  'api.access',
                  'group.cloud_config.settings.edit',
                  'group.create',
                  'group.delete',
                  'group.edit',
                  'group.feature_flags.edit',
                  'group.notification_settings.edit',
                  'group.org.add',
                  'group.org.remove',
                  'group.policy.create',
                  'group.policy.delete',
                  'group.policy.edit',
                  'group.request_access_settings.edit',
                  'group.role.create',
                  'group.role.edit',
                  'group.service_account.create',
                  'group.service_account.delete',
                  'group.service_account.edit',
                  'group.settings.edit',
                  'group.settings.feature_flag.edit',
                  'group.sso.auth0_connection.create',
                  'group.sso.auth0_connection.edit',
                  'group.sso.create',
                  'group.sso.edit',
                  'group.tag.create',
                  'group.tag.delete',
                  'group.user.add',
                  'group.user.provision.accept',
                  'group.user.provision.create',
                  'group.user.provision.delete',
                  'group.user.remove',
                  'group.user.role.edit',
                ]),
                v.description(
                  'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                ),
              ),
              projectId: v.pipe(
                v.string(),
                v.description('Will return only logs for this specific project.'),
              ),
              userId: v.pipe(
                v.string(),
                v.description(
                  "User public ID. Will fetch only audit logs originated from this user's actions.",
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  getGroupGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/group/{groupId}/members',
      tags: ['Groups'],
      summary: 'List all members in a group',
    })
    .input(v.object({ groupId: v.string() })),
  postGroupGroupIdOrgOrgIdMembers: oc
    .route({
      method: 'POST',
      path: '/group/{groupId}/org/{orgId}/members',
      tags: ['Groups'],
      summary: 'Add a member to an organization within a group',
    })
    .input(
      v.object({
        groupId: v.string(),
        orgId: v.string(),
        role: v.optional(
          v.pipe(v.string(), v.description('The role of the user, "admin" or "collaborator".')),
        ),
        userId: v.optional(v.pipe(v.string(), v.description('The id of the user.'))),
      }),
    ),
  getGroupGroupIdOrgs: oc
    .route({
      method: 'GET',
      path: '/group/{groupId}/orgs',
      tags: ['Groups'],
      summary: 'List all organizations in a group',
    })
    .input(
      v.object({
        groupId: v.string(),
        perPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        name: v.optional(v.string()),
      }),
    ),
  getGroupGroupIdRoles: oc
    .route({
      method: 'GET',
      path: '/group/{groupId}/roles',
      tags: ['Groups'],
      summary: 'List all roles in a group',
    })
    .input(v.object({ groupId: v.string() })),
  getGroupGroupIdSettings: oc
    .route({
      method: 'GET',
      path: '/group/{groupId}/settings',
      tags: ['Groups'],
      summary: 'View group settings',
    })
    .input(v.object({ groupId: v.string() })),
  putGroupGroupIdSettings: oc
    .route({
      method: 'PUT',
      path: '/group/{groupId}/settings',
      tags: ['Groups'],
      summary: 'Update group settings',
    })
    .input(v.object({ groupId: v.string() })),
  getGroupGroupIdTags: oc
    .route({
      method: 'GET',
      path: '/group/{groupId}/tags',
      tags: ['Groups'],
      summary: 'List all tags in a group',
    })
    .input(
      v.object({
        groupId: v.string(),
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
  postGroupGroupIdTagsDelete: oc
    .route({
      method: 'POST',
      path: '/group/{groupId}/tags/delete',
      tags: ['Groups'],
      summary: 'Delete tag from group',
    })
    .input(
      v.object({
        groupId: v.string(),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description('force delete tag that has entities (default is `false`).'),
          ),
        ),
        key: v.optional(v.pipe(v.string(), v.description('Valid tag key.'))),
        value: v.optional(v.pipe(v.string(), v.description('Valid tag value.'))),
      }),
    ),
  postMonitorDepGraph: oc
    .route({
      method: 'POST',
      path: '/monitor/dep-graph',
      tags: ['Monitor'],
      summary: 'Monitor Dep Graph',
      description:
        'Use this endpoint to monitor a [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata).',
    })
    .input(
      v.object({
        org: v.optional(v.string()),
        depGraph: v.pipe(
          v.object({
            graph: v.pipe(
              v.object({
                nodes: v.pipe(v.array(v.any()), v.description('Array of node objects.')),
                rootNodeId: v.pipe(
                  v.string(),
                  v.description(
                    'Root node id. Note the root node name is used as your project name.',
                  ),
                ),
              }),
              v.description(
                'Graph object references each pkg and how they depend on each other through the deps property.',
              ),
            ),
            pkgManager: v.pipe(
              v.object({
                name: v.pipe(v.string(), v.description('Package manager name.')),
                repositories: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description(
                      'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                    ),
                  ),
                ),
              }),
              v.description('Package manager information.'),
            ),
            pkgs: v.pipe(v.array(v.any()), v.description('Array of package dependencies.')),
            schemaVersion: v.pipe(
              v.string(),
              v.description('Snyk DepGraph library schema version.'),
            ),
          }),
          v.description(
            'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.partial(
              v.object({
                targetFramework: v.pipe(
                  v.string(),
                  v.description(
                    'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
                  ),
                ),
              }),
            ),
            v.description('Project metadata'),
          ),
        ),
      }),
    ),
  postOrg: oc
    .route({
      method: 'POST',
      path: '/org',
      tags: ['Organizations'],
      summary: 'Create a new organization',
      successStatus: 201,
    })
    .input(
      v.pipe(
        v.object({
          groupId: v.optional(
            v.pipe(
              v.string(),
              v.description('The group ID. The `API_KEY` must have access to this group.'),
            ),
          ),
          name: v.pipe(v.string(), v.description('The name of the new organization')),
          sourceOrgId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              groupId: '4a18d42f-0706-4ad0-b127-24078731fbed',
              name: 'new-org',
              sourceOrgId: '6b4a3261-b68f-43a0-9218-1f082e77f879',
            },
          ],
        }),
      ),
    ),
  deleteOrgOrgId: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}',
      tags: ['Organizations'],
      summary: 'Remove organization',
      successStatus: 204,
    })
    .input(v.object({ orgId: v.string() })),
  postOrgOrgIdAudit: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/audit',
      tags: ['Audit logs'],
      summary: 'Get organization level audit logs',
    })
    .input(
      v.object({
        orgId: v.string(),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sortOrder: v.optional(v.string()),
        filters: v.optional(
          v.partial(
            v.object({
              email: v.pipe(
                v.string(),
                v.description(
                  "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                ),
              ),
              event: v.pipe(
                v.picklist([
                  'api.access',
                  'org.billing.info.edit',
                  'org.billing.subscription.edit',
                  'org.cloud_config.settings.edit',
                  'org.create',
                  'org.delete',
                  'org.edit',
                  'org.ignore_policy.edit',
                  'org.integration.create',
                  'org.integration.delete',
                  'org.integration.edit',
                  'org.integration.settings.edit',
                  'org.language_settings.edit',
                  'org.license_rule.create',
                  'org.license_rule.delete',
                  'org.license_rule.edit',
                  'org.notification_settings.edit',
                  'org.policy.edit',
                  'org.project.add',
                  'org.project.attributes.edit',
                  'org.project.delete',
                  'org.project.edit',
                  'org.project.fix_pr.auto_open',
                  'org.project.fix_pr.manual_open',
                  'org.project.ignore.create',
                  'org.project.ignore.delete',
                  'org.project.ignore.edit',
                  'org.project.monitor',
                  'org.project.pr_check.edit',
                  'org.project.remove',
                  'org.project.settings.delete',
                  'org.project.settings.edit',
                  'org.project.stop_monitor',
                  'org.project.tag.add',
                  'org.project.tag.remove',
                  'org.project.test',
                  'org.request_access_settings.edit',
                  'org.sast_settings.edit',
                  'org.service_account.create',
                  'org.service_account.delete',
                  'org.service_account.edit',
                  'org.service_account.membership.upsert',
                  'org.settings.feature_flag.edit',
                  'org.target.create',
                  'org.target.delete',
                  'org.user.add',
                  'org.user.invite',
                  'org.user.invite.accept',
                  'org.user.invite.revoke',
                  'org.user.invite_link.accept',
                  'org.user.invite_link.create',
                  'org.user.invite_link.revoke',
                  'org.user.leave',
                  'org.user.provision.accept',
                  'org.user.provision.create',
                  'org.user.provision.delete',
                  'org.user.remove',
                  'org.user.role.create',
                  'org.user.role.delete',
                  'org.user.role.details.edit',
                  'org.user.role.edit',
                  'org.user.role.permissions.edit',
                  'org.webhook.add',
                  'org.webhook.delete',
                ]),
                v.description(
                  'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                ),
              ),
              excludeEvent: v.pipe(
                v.picklist([
                  'api.access',
                  'org.billing.info.edit',
                  'org.billing.subscription.edit',
                  'org.cloud_config.settings.edit',
                  'org.create',
                  'org.delete',
                  'org.edit',
                  'org.ignore_policy.edit',
                  'org.integration.create',
                  'org.integration.delete',
                  'org.integration.edit',
                  'org.integration.settings.edit',
                  'org.language_settings.edit',
                  'org.license_rule.create',
                  'org.license_rule.delete',
                  'org.license_rule.edit',
                  'org.notification_settings.edit',
                  'org.policy.edit',
                  'org.project.add',
                  'org.project.attributes.edit',
                  'org.project.delete',
                  'org.project.edit',
                  'org.project.fix_pr.auto_open',
                  'org.project.fix_pr.manual_open',
                  'org.project.ignore.create',
                  'org.project.ignore.delete',
                  'org.project.ignore.edit',
                  'org.project.monitor',
                  'org.project.pr_check.edit',
                  'org.project.remove',
                  'org.project.settings.delete',
                  'org.project.settings.edit',
                  'org.project.stop_monitor',
                  'org.project.tag.add',
                  'org.project.tag.remove',
                  'org.project.test',
                  'org.request_access_settings.edit',
                  'org.sast_settings.edit',
                  'org.service_account.create',
                  'org.service_account.delete',
                  'org.service_account.edit',
                  'org.service_account.membership.upsert',
                  'org.settings.feature_flag.edit',
                  'org.target.create',
                  'org.target.delete',
                  'org.user.add',
                  'org.user.invite',
                  'org.user.invite.accept',
                  'org.user.invite.revoke',
                  'org.user.invite_link.accept',
                  'org.user.invite_link.create',
                  'org.user.invite_link.revoke',
                  'org.user.leave',
                  'org.user.provision.accept',
                  'org.user.provision.create',
                  'org.user.provision.delete',
                  'org.user.remove',
                  'org.user.role.create',
                  'org.user.role.delete',
                  'org.user.role.details.edit',
                  'org.user.role.edit',
                  'org.user.role.permissions.edit',
                  'org.webhook.add',
                  'org.webhook.delete',
                ]),
                v.description(
                  'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                ),
              ),
              projectId: v.pipe(
                v.string(),
                v.description('Will return only logs for this specific project.'),
              ),
              userId: v.pipe(
                v.string(),
                v.description(
                  "User public ID. Will fetch only audit logs originated from this user's actions.",
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  postOrgOrgIdDependencies: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/dependencies',
      tags: ['Dependencies'],
      summary: 'List all dependencies',
    })
    .input(
      v.object({
        orgId: v.string(),
        sortBy: v.optional(
          v.optional(
            v.picklist(['projects', 'dependency', 'severity', 'dependenciesWithIssues']),
            'dependency',
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        perPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filters: v.optional(
          v.partial(
            v.object({
              depStatus: v.pipe(
                v.string(),
                v.description(
                  'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
                ),
              ),
              dependencies: v.pipe(
                v.any(),
                v.description(
                  'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
                ),
              ),
              languages: v.pipe(
                v.array(v.any()),
                v.description('The type of languages to filter the results by'),
              ),
              licenses: v.pipe(
                v.any(),
                v.description('The list of license IDs to filter the results by'),
              ),
              projects: v.pipe(
                v.any(),
                v.description('The list of project IDs to filter the results by'),
              ),
              severity: v.pipe(
                v.array(v.any()),
                v.description('The severities to filter the results by'),
              ),
            }),
          ),
        ),
      }),
    ),
  getOrgOrgIdEntitlementEntitlementKey: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/entitlement/{entitlementKey}',
      tags: ['Entitlements'],
      summary: "Get an organization's entitlement value",
    })
    .input(
      v.object({
        orgId: v.string(),
        entitlementKey: v.picklist(['licenses', 'reports', 'fullVulnDB']),
      }),
    ),
  getOrgOrgIdEntitlements: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/entitlements',
      tags: ['Entitlements'],
      summary: 'List all entitlements',
    })
    .input(v.object({ orgId: v.string() })),
  getOrgOrgIdIntegrations: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/integrations',
      tags: ['Integrations'],
      summary: 'List',
    })
    .input(v.object({ orgId: v.string() })),
  postOrgOrgIdIntegrations: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/integrations',
      tags: ['Integrations'],
      summary: 'Add new integration',
      description: 'Add new integration for given organization.',
    })
    .input(v.object({ orgId: v.string() })),
  putOrgOrgIdIntegrationsIntegrationId: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/integrations/{integrationId}',
      tags: ['Integrations'],
      summary: 'Update existing integration',
      description:
        "+ Update integration's credentials for given organization. Integration must be **not brokered**\n\n+ Enable or disable brokered integration for given organization. *Credentials required for disabling brokered integration*\n\nExamples in right section:\n\n1. Set up a broker for an existing integration\n\n2. Update credentials for an existing non-brokered integration\n\n3. Disable broker for an existing integration",
    })
    .input(v.object({ orgId: v.string(), integrationId: v.string() })),
  deleteOrgOrgIdIntegrationsIntegrationIdAuthentication: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/integrations/{integrationId}/authentication',
      tags: ['Integrations'],
      summary: 'Delete credentials',
      description:
        'Removes any credentials set for this integration. If this is a brokered connection the operation will have no effect.',
    })
    .input(v.object({ orgId: v.string(), integrationId: v.string() })),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionToken: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/integrations/{integrationId}/authentication/provision-token',
      tags: ['Integrations'],
      summary: 'Provision new broker token',
      description:
        'Issue a new and unique provisional broker token for the brokered integration.\n\nUsed for zero down-time token rotation with the Snyk Broker. Once provisioned, the token can be used to initialize a new broker client before using the switch API to update the token in use by the integration.\n\nThe new provisional token will fail to be created if the integration, or any other integration in the same group, already has one provisioned.',
    })
    .input(v.object({ orgId: v.string(), integrationId: v.string() })),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchToken: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/integrations/{integrationId}/authentication/switch-token',
      tags: ['Integrations'],
      summary: 'Switch between broker tokens',
      description:
        'Switch the existing broker token with the provisioned token for this integration and any other in the same group.\nOnly perform this action when you have a Broker client running with the provisioned token.\nThis action will fail if there is no token provisioned for this integration or any integration in the same group.',
    })
    .input(v.object({ orgId: v.string(), integrationId: v.string() })),
  postOrgOrgIdIntegrationsIntegrationIdClone: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/integrations/{integrationId}/clone',
      tags: ['Integrations'],
      summary: 'Clone an integration (with settings and credentials)',
      description:
        'Clone an integration, including all of its settings and credentials from one organization to another organization in the same group.\nThis API supports both brokered and non-brokered integrations.\n\nUse this API for when you want to share a Broker token between several Snyk organizations (integrations).',
    })
    .input(
      v.object({
        orgId: v.string(),
        integrationId: v.string(),
        destinationOrgPublicId: v.pipe(
          v.string(),
          v.description(
            'The organization public ID. The `API_KEY` must have access to this organization.',
          ),
        ),
      }),
    ),
  postOrgOrgIdIntegrationsIntegrationIdImport: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/integrations/{integrationId}/import',
      tags: ['Import Projects'],
      summary: 'Import targets',
      successStatus: 201,
    })
    .input(v.object({ orgId: v.string(), integrationId: v.string() })),
  getOrgOrgIdIntegrationsIntegrationIdImportJobId: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/integrations/{integrationId}/import/{jobId}',
      tags: ['Import Projects'],
      summary: 'Get import job details',
    })
    .input(v.object({ orgId: v.string(), integrationId: v.string(), jobId: v.string() })),
  getOrgOrgIdIntegrationsIntegrationIdSettings: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/integrations/{integrationId}/settings',
      tags: ['Integrations'],
      summary: 'Retrieve',
    })
    .input(v.object({ orgId: v.string(), integrationId: v.string() })),
  putOrgOrgIdIntegrationsIntegrationIdSettings: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/integrations/{integrationId}/settings',
      tags: ['Integrations'],
      summary: 'Update',
    })
    .input(
      v.object({
        orgId: v.string(),
        integrationId: v.string(),
        autoDepUpgradeEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Defines if the functionality is enabled')),
        ),
        autoDepUpgradeIgnoredDependencies: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description('A list of strings defining what dependencies should be ignored'),
          ),
        ),
        autoDepUpgradeLimit: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
            ),
          ),
        ),
        autoDepUpgradeMinAge: v.optional(
          v.pipe(
            v.number(),
            v.description('The age (in days) that an automatic dependency check is valid for'),
          ),
        ),
        autoRemediationPrs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                backlogPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of prioritized backlog issues',
                  ),
                ),
                freshPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                  ),
                ),
                usePatchRemediation: v.pipe(
                  v.boolean(),
                  v.description('If true, allows using patched remediation'),
                ),
              }),
            ),
            v.description('Defines automatic remediation policies'),
          ),
        ),
        dockerfileSCMEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
            ),
          ),
        ),
        manualRemediationPrs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                usePatchRemediation: v.pipe(
                  v.boolean(),
                  v.description('If true, allows using patched remediation'),
                ),
              }),
            ),
            v.description('Defines manual remediation policies'),
          ),
        ),
        pullRequestAssignment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                assignees: v.pipe(
                  v.array(v.any()),
                  v.description(
                    "an array of usernames that have contributed to the organization's project(s).",
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description("if the organization's project(s) will assign Snyk pull requests."),
                ),
                type: v.pipe(
                  v.picklist(['auto', 'manual']),
                  v.description(
                    'a string representing the type of assignment your projects require.',
                  ),
                ),
              }),
            ),
            v.description('assign Snyk pull requests'),
          ),
        ),
        pullRequestFailOnAnyVulns: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
            ),
          ),
        ),
        pullRequestFailOnlyForHighSeverity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
            ),
          ),
        ),
        pullRequestTestEnabled: v.optional(
          v.pipe(v.boolean(), v.description('If opened PRs should be tested')),
        ),
      }),
    ),
  getOrgOrgIdIntegrationsType: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/integrations/{type}',
      tags: ['Integrations'],
      summary: 'Get existing integration by type',
    })
    .input(v.object({ orgId: v.string(), type: v.string() })),
  postOrgOrgIdInvite: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/invite',
      tags: ['Organizations'],
      summary: 'Invite users',
    })
    .input(
      v.object({
        orgId: v.string(),
        email: v.optional(v.pipe(v.string(), v.description('The email of the user.'))),
        isAdmin: v.optional(
          v.pipe(v.boolean(), v.description('(optional) Set the role as admin.')),
        ),
      }),
    ),
  postOrgOrgIdLicenses: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/licenses',
      tags: ['Licenses'],
      summary: 'List all licenses',
    })
    .input(
      v.object({
        orgId: v.string(),
        sortBy: v.optional(
          v.optional(v.picklist(['license', 'dependencies', 'projects', 'severity']), 'license'),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        filters: v.optional(
          v.partial(
            v.object({
              dependencies: v.pipe(
                v.any(),
                v.description('The list of dependency IDs to filter the results by'),
              ),
              languages: v.pipe(
                v.array(v.any()),
                v.description('The type of languages to filter the results by'),
              ),
              licenses: v.pipe(
                v.any(),
                v.description('The list of license IDs to filter the results by'),
              ),
              projects: v.pipe(
                v.any(),
                v.description('The list of project IDs to filter the results by'),
              ),
              severity: v.pipe(
                v.array(v.any()),
                v.description('The severities to filter the results by'),
              ),
            }),
          ),
        ),
      }),
    ),
  getOrgOrgIdMembers: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/members',
      tags: ['Organizations'],
      summary: 'List Members',
    })
    .input(
      v.object({
        orgId: v.string(),
        includeGroupAdmins: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    ),
  putOrgOrgIdMembersUpdateUserId: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/members/update/{userId}',
      tags: ['Organizations'],
      summary: "Update a member's role in the organization",
    })
    .input(
      v.object({
        orgId: v.string(),
        userId: v.string(),
        rolePublicId: v.optional(
          v.pipe(v.string(), v.description('The new role public ID to update the user to.')),
        ),
      }),
    ),
  putOrgOrgIdMembersUserId: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/members/{userId}',
      tags: ['Organizations'],
      summary: 'Update a member in the organization',
    })
    .input(
      v.object({
        orgId: v.string(),
        userId: v.string(),
        role: v.optional(
          v.pipe(v.string(), v.description('The new role of the user, "admin" or "collaborator".')),
        ),
      }),
    ),
  deleteOrgOrgIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/members/{userId}',
      tags: ['Organizations'],
      summary: 'Remove a member from the organization',
    })
    .input(v.object({ orgId: v.string(), userId: v.string() })),
  getOrgOrgIdNotificationSettings: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/notification-settings',
      tags: ['Organizations'],
      summary: 'Get organization notification settings',
    })
    .input(v.object({ orgId: v.string() })),
  putOrgOrgIdNotificationSettings: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/notification-settings',
      tags: ['Organizations'],
      summary: 'Set notification settings',
    })
    .input(
      v.object({
        orgId: v.string(),
        'new-issues-remediations': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            issueSeverity: v.pipe(
              v.picklist(['all', 'high']),
              v.description(
                'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
            issueType: v.pipe(
              v.picklist(['all', 'vuln', 'license', 'none']),
              v.description(
                'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
          }),
        ),
        'project-imported': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          }),
        ),
        'test-limit': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          }),
        ),
        'weekly-report': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          }),
        ),
      }),
    ),
  getOrgOrgIdProjectProjectId: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}',
      tags: ['Projects'],
      summary: 'Retrieve a single project',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string() })),
  putOrgOrgIdProjectProjectId: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/project/{projectId}',
      tags: ['Projects'],
      summary: 'Update a project',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        branch: v.optional(
          v.pipe(v.string(), v.description('The branch that this project should be monitoring')),
        ),
        owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('A user to assign as the project owner.')),
              }),
            ),
            v.description(
              'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
            ),
          ),
        ),
      }),
    ),
  deleteOrgOrgIdProjectProjectId: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/project/{projectId}',
      tags: ['Projects'],
      summary: 'Delete a project',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string() })),
  postOrgOrgIdProjectProjectIdActivate: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/activate',
      tags: ['Projects'],
      summary: 'Activate',
      description:
        'Activating a project will:\n\n- Add a repository webhook for supported integrations.\n\n- Enable pull request tests for new vulnerabilities.\n\n- Open Fix pull request for newly disclosed vulnerabilities.\n\n- Enable recurring tests, sending email alerts about newly disclosed vulnerabilities.',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string() })),
  postOrgOrgIdProjectProjectIdAggregatedIssues: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/aggregated-issues',
      tags: ['Projects'],
      summary: 'List all Aggregated issues',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        filters: v.optional(
          v.partial(
            v.object({
              exploitMaturity: v.pipe(
                v.array(v.any()),
                v.description(
                  'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                ),
              ),
              ignored: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                ),
              ),
              patched: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                ),
              ),
              priority: v.pipe(
                v.partial(
                  v.object({
                    score: v.pipe(
                      v.partial(v.object({ max: v.number(), min: v.number() })),
                      v.description(
                        'Include issues where the priority score is between min and max',
                      ),
                    ),
                  }),
                ),
                v.description('The priority to filter the issues by (Non-IaC projects only)'),
              ),
              severities: v.pipe(
                v.array(v.any()),
                v.description('The severity levels of issues to filter the results by'),
              ),
              types: v.pipe(
                v.array(v.any()),
                v.description(
                  'The type of issues to filter the results by (Non-IaC projects only)',
                ),
              ),
            }),
          ),
        ),
        includeDescription: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            ),
          ),
        ),
        includeIntroducedThrough: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            ),
          ),
        ),
      }),
    ),
  postOrgOrgIdProjectProjectIdAttributes: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/attributes',
      tags: ['Projects'],
      summary: 'Applying attributes',
      description:
        'Applies an attribute to the provided project.\nIt is possible to assign multiple values to each attribute, but you can only assign values to one of the predefined attribute categories, using the predefined options for this category.\nAssigning an attribute requires the caller to be either an Organization Administrator or a Group Administrator.\nAssigning an attribute will override any existing values that the specific attribute already has set.\nIn order to clear out an attribute value, an empty array can be set.',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        criticality: v.optional(v.array(v.any())),
        environment: v.optional(v.array(v.any())),
        lifecycle: v.optional(v.array(v.any())),
      }),
    ),
  postOrgOrgIdProjectProjectIdDeactivate: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/deactivate',
      tags: ['Projects'],
      summary: 'Deactivate',
      description:
        'Deactivating a project will:\n\n- Disable pull request tests for new vulnerabilities.\n\n- Disable Fix pull request from being opened for newly disclosed vulnerabilities.\n\n- Disable recurring tests - email alerts about newly disclosed vulnerabilities will be turned off.\n\n- If the repository has no other active projects, then remove any webhooks related to the project.',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string() })),
  getOrgOrgIdProjectProjectIdDepGraph: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/dep-graph',
      tags: ['Projects'],
      summary: 'Get Project dependency graph',
      successDescription:
        '* A reference implementation of the graph, as well as conversion functions to/from legacy tree format, can be found at: https://github.com/snyk/dep-graph.\n\n* The object might contain additional fields in the future, in a backward-compatible way (`schemaVersion` will change accordingly).',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string() })),
  postOrgOrgIdProjectProjectIdHistory: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/history',
      tags: ['Projects'],
      summary: 'List all project snapshots',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        filters: v.optional(
          v.partial(
            v.object({
              imageId: v.pipe(
                v.string(),
                v.description('For container projects, filter by the ID of the image'),
              ),
            }),
          ),
        ),
      }),
    ),
  postOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssues: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/history/{snapshotId}/aggregated-issues',
      tags: ['Projects'],
      summary: 'List all project snapshot aggregated issues',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        snapshotId: v.string(),
        filters: v.optional(
          v.partial(
            v.object({
              exploitMaturity: v.pipe(
                v.array(v.any()),
                v.description(
                  'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                ),
              ),
              ignored: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                ),
              ),
              patched: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                ),
              ),
              priority: v.pipe(
                v.partial(
                  v.object({
                    score: v.pipe(
                      v.partial(v.object({ max: v.number(), min: v.number() })),
                      v.description(
                        'Include issues where the priority score is between min and max',
                      ),
                    ),
                  }),
                ),
                v.description('The priority to filter the issues by (Non-IaC projects only)'),
              ),
              severities: v.pipe(
                v.array(v.any()),
                v.description('The severity levels of issues to filter the results by'),
              ),
              types: v.pipe(
                v.array(v.any()),
                v.description(
                  'The type of issues to filter the results by (Non-IaC projects only)',
                ),
              ),
            }),
          ),
        ),
        includeDescription: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            ),
          ),
        ),
        includeIntroducedThrough: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            ),
          ),
        ),
      }),
    ),
  getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPaths: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/history/{snapshotId}/issue/{issueId}/paths',
      tags: ['Projects'],
      summary: 'List all project snapshot issue paths',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        snapshotId: v.string(),
        issueId: v.string(),
        perPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    ),
  getOrgOrgIdProjectProjectIdIgnoreIssueId: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
      tags: ['Projects'],
      summary: 'Retrieve ignore',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() })),
  postOrgOrgIdProjectProjectIdIgnoreIssueId: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
      tags: ['Projects'],
      summary: 'Add ignore',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        issueId: v.string(),
        disregardIfFixable: v.pipe(
          v.boolean(),
          v.description('Only ignore the issue if no upgrade or patch is available.'),
        ),
        expires: v.optional(
          v.pipe(
            v.string(),
            v.description('The timestamp that the issue will no longer be ignored.'),
          ),
        ),
        ignorePath: v.optional(
          v.pipe(
            v.string(),
            v.description('The path to ignore (default is `*` which represents all paths).'),
          ),
        ),
        reason: v.optional(
          v.pipe(v.string(), v.description('The reason that the issue was ignored.')),
        ),
        reasonType: v.pipe(
          v.picklist(['not-vulnerable', 'wont-fix', 'temporary-ignore']),
          v.description('The classification of the ignore.'),
        ),
      }),
    ),
  putOrgOrgIdProjectProjectIdIgnoreIssueId: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
      tags: ['Projects'],
      summary: 'Replace ignores',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() })),
  deleteOrgOrgIdProjectProjectIdIgnoreIssueId: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
      tags: ['Projects'],
      summary: 'Delete ignores',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() })),
  getOrgOrgIdProjectProjectIdIgnores: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/ignores',
      tags: ['Projects'],
      summary: 'List all ignores',
      description:
        'Temporary ignores include an `expires` attribute, while permanent ignores do not.',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string() })),
  postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/issue/{issueId}/jira-issue',
      tags: ['Projects'],
      summary: 'Create jira issue',
    })
    .input(
      v.object({
        issueId: v.string(),
        orgId: v.string(),
        projectId: v.string(),
        fields: v.optional(
          v.partial(
            v.object({
              issuetype: v.pipe(
                v.partial(v.object({})),
                v.description(
                  'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                ),
              ),
              project: v.pipe(
                v.partial(v.object({})),
                v.description(
                  'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                ),
              ),
              summary: v.pipe(
                v.string(),
                v.description(
                  'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  getOrgOrgIdProjectProjectIdIssueIssueIdPaths: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/issue/{issueId}/paths',
      tags: ['Projects'],
      summary: 'List all project issue paths',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        issueId: v.string(),
        snapshotId: v.optional(v.optional(v.string(), 'latest')),
        perPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    ),
  getOrgOrgIdProjectProjectIdJiraIssues: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/jira-issues',
      tags: ['Projects'],
      summary: 'List all jira issues',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string() })),
  putOrgOrgIdProjectProjectIdMove: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/project/{projectId}/move',
      tags: ['Projects'],
      summary: 'Move project to a different organization',
      description:
        'Note: when moving a project to a new organization, the historical data used for reporting does not move with it.',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        targetOrgId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
            ),
          ),
        ),
      }),
    ),
  getOrgOrgIdProjectProjectIdSettings: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/settings',
      tags: ['Projects'],
      summary: 'List project settings',
      successDescription:
        'The response will contain only attributes that can be updated (see `ATTRIBUTES` section in `Update project settings`) and that have been previously set.',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string() })),
  putOrgOrgIdProjectProjectIdSettings: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/project/{projectId}/settings',
      tags: ['Projects'],
      summary: 'Update project settings',
      successDescription:
        'The response will contain the attributes and values that have been sent in the request and successfully updated.',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        autoDepUpgradeEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
            ),
          ),
        ),
        autoDepUpgradeIgnoredDependencies: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
            ),
          ),
        ),
        autoDepUpgradeLimit: v.optional(
          v.pipe(v.number(), v.description('The limit on auto dependency upgrade PRs.')),
        ),
        autoDepUpgradeMinAge: v.optional(
          v.pipe(
            v.number(),
            v.description('The age (in days) that an automatic dependency check is valid for'),
          ),
        ),
        autoRemediationPrs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                backlogPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                  ),
                ),
                freshPrsEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, allows automatic remediation of prioritized backlog issues',
                  ),
                ),
                usePatchRemediation: v.pipe(
                  v.boolean(),
                  v.description('If true, allows using patched remediation'),
                ),
              }),
            ),
            v.description('Defines automatic remediation policies'),
          ),
        ),
        pullRequestAssignment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                assignees: v.pipe(
                  v.array(v.any()),
                  v.description(
                    "an array of usernames that have contributed to the organization's project(s).",
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description("if the organization's project(s) will assign Snyk pull requests."),
                ),
                type: v.pipe(
                  v.picklist(['auto', 'manual']),
                  v.description(
                    'a string representing the type of assignment your projects require.',
                  ),
                ),
              }),
            ),
            v.description('assign Snyk pull requests'),
          ),
        ),
        pullRequestFailOnAnyVulns: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
            ),
          ),
        ),
        pullRequestFailOnlyForHighSeverity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
            ),
          ),
        ),
        pullRequestTestEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq'),
          ),
        ),
      }),
    ),
  deleteOrgOrgIdProjectProjectIdSettings: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/project/{projectId}/settings',
      tags: ['Projects'],
      summary: 'Delete project settings',
      description:
        'Deleting project settings will set the project to inherit default settings from its integration.',
      successStatus: 204,
    })
    .input(v.object({ orgId: v.string(), projectId: v.string() })),
  postOrgOrgIdProjectProjectIdTags: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/tags',
      tags: ['Projects'],
      summary: 'Add a tag to a project',
      description: '​',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description('Alphanumeric including - and _ with a limit of 30 characters'),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('Alphanumeric including - and _ with a limit of 50 characters'),
          ),
        ),
      }),
    ),
  postOrgOrgIdProjectProjectIdTagsRemove: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/tags/remove',
      tags: ['Projects'],
      summary: 'Remove a tag from a project',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description('Alphanumeric including - and _ with a limit of 30 characters'),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('Alphanumeric including - and _ with a limit of 50 characters'),
          ),
        ),
      }),
    ),
  postOrgOrgIdProjects: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/projects',
      tags: ['Projects'],
      summary: 'List all projects',
    })
    .input(
      v.object({
        orgId: v.string(),
        filters: v.optional(
          v.partial(
            v.object({
              attributes: v.pipe(
                v.partial(
                  v.object({
                    criticality: v.array(v.any()),
                    environment: v.array(v.any()),
                    lifecycle: v.array(v.any()),
                  }),
                ),
                v.description(
                  'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
                ),
              ),
              isMonitored: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'If supplied, only projects that have a name that **starts with** this value will be returned',
                ),
              ),
              origin: v.pipe(
                v.string(),
                v.description(
                  'If supplied, only projects that exactly match this origin will be returned',
                ),
              ),
              tags: v.partial(
                v.object({
                  includes: v.pipe(
                    v.array(v.any()),
                    v.description(
                      'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                    ),
                  ),
                }),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'If supplied, only projects that exactly match this type will be returned',
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  getOrgOrgIdProvision: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/provision',
      tags: ['Organizations'],
      summary: 'List pending user provisions',
    })
    .input(v.object({ orgId: v.string() })),
  postOrgOrgIdProvision: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/provision',
      tags: ['Organizations'],
      summary: 'Provision a user to the organization',
    })
    .input(
      v.object({
        orgId: v.string(),
        email: v.pipe(v.string(), v.description('The email of the user.')),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
            ),
          ),
        ),
        rolePublicId: v.optional(
          v.pipe(v.string(), v.description('ID of the role to grant this user.')),
        ),
      }),
    ),
  deleteOrgOrgIdProvision: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/provision',
      tags: ['Organizations'],
      summary: 'Delete pending user provision',
    })
    .input(v.object({ orgId: v.string() })),
  getOrgOrgIdSettings: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/settings',
      tags: ['Organizations'],
      summary: 'View organization settings',
    })
    .input(v.object({ orgId: v.string() })),
  putOrgOrgIdSettings: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/settings',
      tags: ['Organizations'],
      summary: 'Update organization settings',
      description: 'Settings that are not provided will not be modified.',
    })
    .input(
      v.object({
        orgId: v.string(),
        requestAccess: v.optional(
          v.pipe(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether requesting access to the organization is enabled.'),
              ),
            }),
            v.description(
              'Can only be updated if `API_KEY` has edit access to request access settings.',
            ),
          ),
        ),
      }),
    ),
  getOrgOrgIdWebhooks: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/webhooks',
      tags: ['Webhooks'],
      summary: 'List webhooks',
    })
    .input(v.object({ orgId: v.string() })),
  postOrgOrgIdWebhooks: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/webhooks',
      tags: ['Webhooks'],
      summary: 'Create a webhook',
    })
    .input(
      v.object({
        orgId: v.string(),
        secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
            ),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
            ),
          ),
        ),
      }),
    ),
  getOrgOrgIdWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Retrieve a webhook',
    })
    .input(v.object({ orgId: v.string(), webhookId: v.string() })),
  deleteOrgOrgIdWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
    })
    .input(v.object({ orgId: v.string(), webhookId: v.string() })),
  postOrgOrgIdWebhooksWebhookIdPing: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/webhooks/{webhookId}/ping',
      tags: ['Webhooks'],
      summary: 'Ping a webhook',
    })
    .input(v.object({ orgId: v.string(), webhookId: v.string() })),
  getOrgs: oc.route({
    method: 'GET',
    path: '/orgs',
    tags: ['Organizations'],
    summary: 'List all the organizations a user belongs to',
  }),
  postReportingCountsIssues: oc
    .route({
      method: 'POST',
      path: '/reporting/counts/issues',
      tags: ['Reporting API'],
      summary: 'Get issue counts',
    })
    .input(
      v.object({
        from: v.string(),
        to: v.string(),
        groupBy: v.optional(v.picklist(['severity', 'fixable', 'project,[severity|fixable]'])),
        filters: v.optional(
          v.object({
            fixable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                ),
              ),
            ),
            ignored: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                ),
              ),
            ),
            isPatchable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                ),
              ),
            ),
            isPinnable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                ),
              ),
            ),
            isUpgradable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                ),
              ),
            ),
            languages: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The type of languages to filter the results by'),
              ),
            ),
            orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
            patched: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                ),
              ),
            ),
            priorityScore: v.optional(
              v.pipe(
                v.partial(v.object({ max: v.number(), min: v.number() })),
                v.description('The priority score ranging between 0-1000'),
              ),
            ),
            projects: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
                ),
              ),
            ),
            severity: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The severity levels of issues to filter the results by'),
              ),
            ),
            types: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The type of issues to filter the results by'),
              ),
            ),
          }),
        ),
      }),
    ),
  postReportingCountsIssuesLatest: oc
    .route({
      method: 'POST',
      path: '/reporting/counts/issues/latest',
      tags: ['Reporting API'],
      summary: 'Get latest issue counts',
    })
    .input(
      v.object({
        groupBy: v.optional(v.picklist(['severity', 'fixable', 'project,[severity|fixable]'])),
        filters: v.optional(
          v.object({
            fixable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                ),
              ),
            ),
            ignored: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                ),
              ),
            ),
            isPatchable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                ),
              ),
            ),
            isPinnable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                ),
              ),
            ),
            isUpgradable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                ),
              ),
            ),
            languages: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The type of languages to filter the results by'),
              ),
            ),
            orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
            patched: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                ),
              ),
            ),
            priorityScore: v.optional(
              v.pipe(
                v.partial(v.object({ max: v.number(), min: v.number() })),
                v.description('The priority score ranging between 0-1000'),
              ),
            ),
            projects: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
                ),
              ),
            ),
            severity: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The severity levels of issues to filter the results by'),
              ),
            ),
            types: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The type of issues to filter the results by'),
              ),
            ),
          }),
        ),
      }),
    ),
  postReportingCountsProjects: oc
    .route({
      method: 'POST',
      path: '/reporting/counts/projects',
      tags: ['Reporting API'],
      summary: 'Get project counts',
    })
    .input(
      v.object({
        from: v.string(),
        to: v.string(),
        filters: v.optional(
          v.object({
            languages: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The type of languages to filter the results by'),
              ),
            ),
            orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
            projects: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'The list of project IDs to filter the results by, max projects allowed is 1000',
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  postReportingCountsProjectsLatest: oc
    .route({
      method: 'POST',
      path: '/reporting/counts/projects/latest',
      tags: ['Reporting API'],
      summary: 'Get latest project counts',
    })
    .input(
      v.pipe(
        v.partial(
          v.object({
            filters: v.object({
              languages: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description('The type of languages to filter the results by'),
                ),
              ),
              orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
              projects: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                  ),
                ),
              ),
            }),
          }),
        ),
        v.metadata({
          examples: [
            {
              filters: {
                languages: [
                  'node',
                  'javascript',
                  'ruby',
                  'java',
                  'scala',
                  'python',
                  'golang',
                  'php',
                  'dotnet',
                  'swift-objective-c',
                  'elixir',
                  'docker',
                  'linux',
                  'dockerfile',
                  'terraform',
                  'kubernetes',
                  'helm',
                  'cloudformation',
                ],
                orgs: [],
                projects: [],
              },
            },
          ],
        }),
      ),
    ),
  postReportingCountsTests: oc
    .route({
      method: 'POST',
      path: '/reporting/counts/tests',
      tags: ['Reporting API'],
      summary: 'Get test counts',
    })
    .input(
      v.object({
        from: v.string(),
        to: v.string(),
        groupBy: v.optional(v.picklist(['isPrivate', 'issuesPrevented'])),
        filters: v.optional(
          v.object({
            isPrivate: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
                ),
              ),
            ),
            issuesPrevented: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
                ),
              ),
            ),
            orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
            projects: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  postReportingIssues: oc
    .route({
      method: 'POST',
      path: '/reporting/issues/',
      tags: ['Reporting API'],
      summary: 'Get list of issues',
    })
    .input(
      v.object({
        from: v.string(),
        to: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sortBy: v.optional(
          v.picklist([
            'severity',
            'issueTitle',
            'projectName',
            'isFixed',
            'isPatched',
            'isIgnored',
            'introducedDate',
            'isUpgradable',
            'isPatchable',
            'priorityScore',
          ]),
        ),
        order: v.optional(v.string()),
        groupBy: v.optional(v.literal('issue')),
        filters: v.optional(
          v.object({
            exploitMaturity: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The exploit maturity levels of issues to filter the results by'),
              ),
            ),
            fixable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                ),
              ),
            ),
            identifier: v.optional(
              v.pipe(
                v.string(),
                v.description('Search term to filter issue name by, or an exact CVE or CWE'),
              ),
            ),
            ignored: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                ),
              ),
            ),
            isFixed: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                ),
              ),
            ),
            isPatchable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                ),
              ),
            ),
            isPinnable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                ),
              ),
            ),
            isUpgradable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                ),
              ),
            ),
            issues: v.optional(
              v.pipe(v.any(), v.description('The list of issue IDs to filter issues by')),
            ),
            languages: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The type of languages to filter the results by'),
              ),
            ),
            orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
            patched: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                ),
              ),
            ),
            priorityScore: v.optional(
              v.pipe(
                v.partial(v.object({ max: v.number(), min: v.number() })),
                v.description('The priority score ranging between 0-1000'),
              ),
            ),
            projects: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
                ),
              ),
            ),
            severity: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The severity levels of issues to filter the results by'),
              ),
            ),
            types: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The type of issues to filter the results by'),
              ),
            ),
          }),
        ),
      }),
    ),
  postReportingIssuesLatest: oc
    .route({
      method: 'POST',
      path: '/reporting/issues/latest',
      tags: ['Reporting API'],
      summary: 'Get list of latest issues',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sortBy: v.optional(
          v.picklist([
            'severity',
            'issueTitle',
            'projectName',
            'isFixed',
            'isPatched',
            'isIgnored',
            'introducedDate',
            'isUpgradable',
            'isPatchable',
            'priorityScore',
          ]),
        ),
        order: v.optional(v.string()),
        groupBy: v.optional(v.literal('issue')),
        filters: v.optional(
          v.object({
            exploitMaturity: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The exploit maturity levels of issues to filter the results by'),
              ),
            ),
            fixable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                ),
              ),
            ),
            identifier: v.optional(
              v.pipe(
                v.string(),
                v.description('Search term to filter issue name by, or an exact CVE or CWE'),
              ),
            ),
            ignored: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                ),
              ),
            ),
            isFixed: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                ),
              ),
            ),
            isPatchable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                ),
              ),
            ),
            isPinnable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                ),
              ),
            ),
            isUpgradable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                ),
              ),
            ),
            issues: v.optional(
              v.pipe(v.any(), v.description('The list of issue IDs to filter issues by')),
            ),
            languages: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The type of languages to filter the results by'),
              ),
            ),
            orgs: v.pipe(v.any(), v.description('The list of org IDs to filter the results by')),
            patched: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                ),
              ),
            ),
            priorityScore: v.optional(
              v.pipe(
                v.partial(v.object({ max: v.number(), min: v.number() })),
                v.description('The priority score ranging between 0-1000'),
              ),
            ),
            projects: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'The list of project IDs to filter issues by, max projects allowed is 1000',
                ),
              ),
            ),
            severity: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The severity levels of issues to filter the results by'),
              ),
            ),
            types: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description('The type of issues to filter the results by'),
              ),
            ),
          }),
        ),
      }),
    ),
  postTestComposer: oc
    .route({
      method: 'POST',
      path: '/test/composer',
      tags: ['Test'],
      summary: 'Test composer.json & composer.lock file',
      description:
        'You can test your Composer packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `composer.json` and a `composer.lock`.',
    })
    .input(
      v.pipe(
        v.object({
          encoding: v.pipe(
            v.optional(v.picklist(['plain', 'base64']), 'base64'),
            v.description('the encoding for the manifest files sent.'),
          ),
          files: v.pipe(
            v.object({
              additional: v.pipe(
                v.array(v.any()),
                v.description('a lockfile encoded according the the "encoding" field.'),
              ),
              target: v.pipe(
                v.partial(v.object({ contents: v.string() })),
                v.description(
                  'the `composer.json` file, encoded according the the "encoding" field.',
                ),
              ),
            }),
            v.description('The manifest files:'),
          ),
        }),
        v.metadata({
          examples: [
            {
              encoding: 'base64',
              files: {
                additional: [
                  {
                    contents:
                      '{"_readme":["This file locks the dependencies of your project to a known state","Read more about it at https://getcomposer.org/doc/01-basic-usage.md#composer-lock-the-lock-file","This file is @generated automatically"],"content-hash":"3a3771e545494c4c098e639bd68602ba","packages":[{"name":"aws/aws-sdk-php","version":"3.0.0","source":{"type":"git","url":"https://github.com/aws/aws-sdk-php.git","reference":"4018c8f14a9e53003bb0417fa859c6a7ad57b53b"},"dist":{"type":"zip","url":"https://api.github.com/repos/aws/aws-sdk-php/zipball/4018c8f14a9e53003bb0417fa859c6a7ad57b53b","reference":"4018c8f14a9e53003bb0417fa859c6a7ad57b53b","shasum":""},"require":{"guzzlehttp/guzzle":"^5.3 || ^6.0.1","guzzlehttp/promises":"^1.0.0","guzzlehttp/psr7":"^1.0.0","mtdowling/jmespath.php":"^2.2","php":">=5.5"},"require-dev":{"ext-dom":"*","ext-json":"*","ext-openssl":"*","ext-pcre":"*","ext-simplexml":"*","ext-spl":"*","phpunit/phpunit":"^4.0"},"suggest":{"ext-curl":"To send requests using cURL","ext-openssl":"Allows working with CloudFront private distributions and verifying received SNS messages"},"type":"library","extra":{"branch-alias":{"dev-master":"3.0-dev"}},"autoload":{"psr-4":{"Aws\\":"src/"},"files":["src/functions.php"]},"notification-url":"https://packagist.org/downloads/","license":["Apache-2.0"],"authors":[{"name":"Amazon Web Services","homepage":"http://aws.amazon.com"}],"description":"AWS SDK for PHP - Use Amazon Web Services in your PHP project","homepage":"http://aws.amazon.com/sdkforphp","keywords":["amazon","aws","cloud","dynamodb","ec2","glacier","s3","sdk"],"time":"2015-05-27T20:07:42+00:00"},{"name":"doctrine/annotations","version":"v1.5.0","source":{"type":"git","url":"https://github.com/doctrine/annotations.git","reference":"5beebb01b025c94e93686b7a0ed3edae81fe3e7f"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/annotations/zipball/5beebb01b025c94e93686b7a0ed3edae81fe3e7f","reference":"5beebb01b025c94e93686b7a0ed3edae81fe3e7f","shasum":""},"require":{"doctrine/lexer":"1.*","php":"^7.1"},"require-dev":{"doctrine/cache":"1.*","phpunit/phpunit":"^5.7"},"type":"library","extra":{"branch-alias":{"dev-master":"1.5.x-dev"}},"autoload":{"psr-4":{"Doctrine\\Common\\Annotations\\":"lib/Doctrine/Common/Annotations"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Docblock Annotations Parser","homepage":"http://www.doctrine-project.org","keywords":["annotations","docblock","parser"],"time":"2017-07-22T10:58:02+00:00"},{"name":"doctrine/cache","version":"v1.7.1","source":{"type":"git","url":"https://github.com/doctrine/cache.git","reference":"b3217d58609e9c8e661cd41357a54d926c4a2a1a"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/cache/zipball/b3217d58609e9c8e661cd41357a54d926c4a2a1a","reference":"b3217d58609e9c8e661cd41357a54d926c4a2a1a","shasum":""},"require":{"php":"~7.1"},"conflict":{"doctrine/common":">2.2,<2.4"},"require-dev":{"alcaeus/mongo-php-adapter":"^1.1","mongodb/mongodb":"^1.1","phpunit/phpunit":"^5.7","predis/predis":"~1.0"},"suggest":{"alcaeus/mongo-php-adapter":"Required to use legacy MongoDB driver"},"type":"library","extra":{"branch-alias":{"dev-master":"1.7.x-dev"}},"autoload":{"psr-4":{"Doctrine\\Common\\Cache\\":"lib/Doctrine/Common/Cache"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Caching library offering an object-oriented API for many cache backends","homepage":"http://www.doctrine-project.org","keywords":["cache","caching"],"time":"2017-08-25T07:02:50+00:00"},{"name":"doctrine/collections","version":"v1.5.0","source":{"type":"git","url":"https://github.com/doctrine/collections.git","reference":"a01ee38fcd999f34d9bfbcee59dbda5105449cbf"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/collections/zipball/a01ee38fcd999f34d9bfbcee59dbda5105449cbf","reference":"a01ee38fcd999f34d9bfbcee59dbda5105449cbf","shasum":""},"require":{"php":"^7.1"},"require-dev":{"doctrine/coding-standard":"~0.1@dev","phpunit/phpunit":"^5.7"},"type":"library","extra":{"branch-alias":{"dev-master":"1.3.x-dev"}},"autoload":{"psr-0":{"Doctrine\\Common\\Collections\\":"lib/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Collections Abstraction library","homepage":"http://www.doctrine-project.org","keywords":["array","collections","iterator"],"time":"2017-07-22T10:37:32+00:00"},{"name":"doctrine/common","version":"v2.5.0","source":{"type":"git","url":"https://github.com/doctrine/common.git","reference":"cd8daf2501e10c63dced7b8b9b905844316ae9d3"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/common/zipball/cd8daf2501e10c63dced7b8b9b905844316ae9d3","reference":"cd8daf2501e10c63dced7b8b9b905844316ae9d3","shasum":""},"require":{"doctrine/annotations":"1.*","doctrine/cache":"1.*","doctrine/collections":"1.*","doctrine/inflector":"1.*","doctrine/lexer":"1.*","php":">=5.3.2"},"require-dev":{"phpunit/phpunit":"~3.7"},"type":"library","extra":{"branch-alias":{"dev-master":"2.6.x-dev"}},"autoload":{"psr-0":{"Doctrine\\Common\\":"lib/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Common Library for Doctrine projects","homepage":"http://www.doctrine-project.org","keywords":["annotations","collections","eventmanager","persistence","spl"],"time":"2015-04-02T19:55:44+00:00"},{"name":"doctrine/inflector","version":"v1.2.0","source":{"type":"git","url":"https://github.com/doctrine/inflector.git","reference":"e11d84c6e018beedd929cff5220969a3c6d1d462"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/inflector/zipball/e11d84c6e018beedd929cff5220969a3c6d1d462","reference":"e11d84c6e018beedd929cff5220969a3c6d1d462","shasum":""},"require":{"php":"^7.0"},"require-dev":{"phpunit/phpunit":"^6.2"},"type":"library","extra":{"branch-alias":{"dev-master":"1.2.x-dev"}},"autoload":{"psr-4":{"Doctrine\\Common\\Inflector\\":"lib/Doctrine/Common/Inflector"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Benjamin Eberlei","email":"kontakt@beberlei.de"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Jonathan Wage","email":"jonwage@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Common String Manipulations with regard to casing and singular/plural rules.","homepage":"http://www.doctrine-project.org","keywords":["inflection","pluralize","singularize","string"],"time":"2017-07-22T12:18:28+00:00"},{"name":"doctrine/lexer","version":"v1.0.1","source":{"type":"git","url":"https://github.com/doctrine/lexer.git","reference":"83893c552fd2045dd78aef794c31e694c37c0b8c"},"dist":{"type":"zip","url":"https://api.github.com/repos/doctrine/lexer/zipball/83893c552fd2045dd78aef794c31e694c37c0b8c","reference":"83893c552fd2045dd78aef794c31e694c37c0b8c","shasum":""},"require":{"php":">=5.3.2"},"type":"library","extra":{"branch-alias":{"dev-master":"1.0.x-dev"}},"autoload":{"psr-0":{"Doctrine\\Common\\Lexer\\":"lib/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Roman Borschel","email":"roman@code-factory.org"},{"name":"Guilherme Blanco","email":"guilhermeblanco@gmail.com"},{"name":"Johannes Schmitt","email":"schmittjoh@gmail.com"}],"description":"Base library for a lexer that can be used in Top-Down, Recursive Descent Parsers.","homepage":"http://www.doctrine-project.org","keywords":["lexer","parser"],"time":"2014-09-09T13:34:57+00:00"},{"name":"guzzlehttp/guzzle","version":"6.3.0","source":{"type":"git","url":"https://github.com/guzzle/guzzle.git","reference":"f4db5a78a5ea468d4831de7f0bf9d9415e348699"},"dist":{"type":"zip","url":"https://api.github.com/repos/guzzle/guzzle/zipball/f4db5a78a5ea468d4831de7f0bf9d9415e348699","reference":"f4db5a78a5ea468d4831de7f0bf9d9415e348699","shasum":""},"require":{"guzzlehttp/promises":"^1.0","guzzlehttp/psr7":"^1.4","php":">=5.5"},"require-dev":{"ext-curl":"*","phpunit/phpunit":"^4.0 || ^5.0","psr/log":"^1.0"},"suggest":{"psr/log":"Required for using the Log middleware"},"type":"library","extra":{"branch-alias":{"dev-master":"6.2-dev"}},"autoload":{"files":["src/functions_include.php"],"psr-4":{"GuzzleHttp\\":"src/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"}],"description":"Guzzle is a PHP HTTP client library","homepage":"http://guzzlephp.org/","keywords":["client","curl","framework","http","http client","rest","web service"],"time":"2017-06-22T18:50:49+00:00"},{"name":"guzzlehttp/promises","version":"v1.3.1","source":{"type":"git","url":"https://github.com/guzzle/promises.git","reference":"a59da6cf61d80060647ff4d3eb2c03a2bc694646"},"dist":{"type":"zip","url":"https://api.github.com/repos/guzzle/promises/zipball/a59da6cf61d80060647ff4d3eb2c03a2bc694646","reference":"a59da6cf61d80060647ff4d3eb2c03a2bc694646","shasum":""},"require":{"php":">=5.5.0"},"require-dev":{"phpunit/phpunit":"^4.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.4-dev"}},"autoload":{"psr-4":{"GuzzleHttp\\Promise\\":"src/"},"files":["src/functions_include.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"}],"description":"Guzzle promises library","keywords":["promise"],"time":"2016-12-20T10:07:11+00:00"},{"name":"guzzlehttp/psr7","version":"1.4.2","source":{"type":"git","url":"https://github.com/guzzle/psr7.git","reference":"f5b8a8512e2b58b0071a7280e39f14f72e05d87c"},"dist":{"type":"zip","url":"https://api.github.com/repos/guzzle/psr7/zipball/f5b8a8512e2b58b0071a7280e39f14f72e05d87c","reference":"f5b8a8512e2b58b0071a7280e39f14f72e05d87c","shasum":""},"require":{"php":">=5.4.0","psr/http-message":"~1.0"},"provide":{"psr/http-message-implementation":"1.0"},"require-dev":{"phpunit/phpunit":"~4.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.4-dev"}},"autoload":{"psr-4":{"GuzzleHttp\\Psr7\\":"src/"},"files":["src/functions_include.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"},{"name":"Tobias Schultze","homepage":"https://github.com/Tobion"}],"description":"PSR-7 message implementation that also provides common utility methods","keywords":["http","message","request","response","stream","uri","url"],"time":"2017-03-20T17:10:46+00:00"},{"name":"mtdowling/jmespath.php","version":"2.4.0","source":{"type":"git","url":"https://github.com/jmespath/jmespath.php.git","reference":"adcc9531682cf87dfda21e1fd5d0e7a41d292fac"},"dist":{"type":"zip","url":"https://api.github.com/repos/jmespath/jmespath.php/zipball/adcc9531682cf87dfda21e1fd5d0e7a41d292fac","reference":"adcc9531682cf87dfda21e1fd5d0e7a41d292fac","shasum":""},"require":{"php":">=5.4.0"},"require-dev":{"phpunit/phpunit":"~4.0"},"bin":["bin/jp.php"],"type":"library","extra":{"branch-alias":{"dev-master":"2.0-dev"}},"autoload":{"psr-4":{"JmesPath\\":"src/"},"files":["src/JmesPath.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Michael Dowling","email":"mtdowling@gmail.com","homepage":"https://github.com/mtdowling"}],"description":"Declaratively specify how to extract elements from a JSON document","keywords":["json","jsonpath"],"time":"2016-12-03T22:08:25+00:00"},{"name":"psr/http-message","version":"1.0.1","source":{"type":"git","url":"https://github.com/php-fig/http-message.git","reference":"f6561bf28d520154e4b0ec72be95418abe6d9363"},"dist":{"type":"zip","url":"https://api.github.com/repos/php-fig/http-message/zipball/f6561bf28d520154e4b0ec72be95418abe6d9363","reference":"f6561bf28d520154e4b0ec72be95418abe6d9363","shasum":""},"require":{"php":">=5.3.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.0.x-dev"}},"autoload":{"psr-4":{"Psr\\Http\\Message\\":"src/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"PHP-FIG","homepage":"http://www.php-fig.org/"}],"description":"Common interface for HTTP messages","homepage":"https://github.com/php-fig/http-message","keywords":["http","http-message","psr","psr-7","request","response"],"time":"2016-08-06T14:39:51+00:00"},{"name":"psr/log","version":"1.0.2","source":{"type":"git","url":"https://github.com/php-fig/log.git","reference":"4ebe3a8bf773a19edfe0a84b6585ba3d401b724d"},"dist":{"type":"zip","url":"https://api.github.com/repos/php-fig/log/zipball/4ebe3a8bf773a19edfe0a84b6585ba3d401b724d","reference":"4ebe3a8bf773a19edfe0a84b6585ba3d401b724d","shasum":""},"require":{"php":">=5.3.0"},"type":"library","extra":{"branch-alias":{"dev-master":"1.0.x-dev"}},"autoload":{"psr-4":{"Psr\\Log\\":"Psr/Log/"}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"PHP-FIG","homepage":"http://www.php-fig.org/"}],"description":"Common interface for logging libraries","homepage":"https://github.com/php-fig/log","keywords":["log","psr","psr-3"],"time":"2016-10-10T12:19:37+00:00"},{"name":"symfony/icu","version":"v1.2.2","target-dir":"Symfony/Component/Icu","source":{"type":"git","url":"https://github.com/symfony/icu.git","reference":"d4d85d6055b87f394d941b45ddd3a9173e1e3d2a"},"dist":{"type":"zip","url":"https://api.github.com/repos/symfony/icu/zipball/d4d85d6055b87f394d941b45ddd3a9173e1e3d2a","reference":"d4d85d6055b87f394d941b45ddd3a9173e1e3d2a","shasum":""},"require":{"ext-intl":"*","lib-icu":">=4.4","php":">=5.3.3","symfony/intl":"~2.3"},"type":"library","autoload":{"psr-0":{"Symfony\\Component\\Icu\\":""}},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Symfony Community","homepage":"http://symfony.com/contributors"},{"name":"Bernhard Schussek","email":"bschussek@gmail.com"}],"description":"Contains an excerpt of the ICU data and classes to load it.","homepage":"http://symfony.com","keywords":["icu","intl"],"abandoned":"symfony/intl","time":"2014-07-25T09:58:17+00:00"},{"name":"symfony/symfony","version":"v2.3.1","source":{"type":"git","url":"https://github.com/symfony/symfony.git","reference":"0902c606b4df1161f5b786ae89f37b71380b1f23"},"dist":{"type":"zip","url":"https://api.github.com/repos/symfony/symfony/zipball/0902c606b4df1161f5b786ae89f37b71380b1f23","reference":"0902c606b4df1161f5b786ae89f37b71380b1f23","shasum":""},"require":{"doctrine/common":"~2.2","php":">=5.3.3","psr/log":"~1.0","symfony/icu":"~1.0","twig/twig":"~1.11"},"replace":{"symfony/browser-kit":"self.version","symfony/class-loader":"self.version","symfony/config":"self.version","symfony/console":"self.version","symfony/css-selector":"self.version","symfony/debug":"self.version","symfony/dependency-injection":"self.version","symfony/doctrine-bridge":"self.version","symfony/dom-crawler":"self.version","symfony/event-dispatcher":"self.version","symfony/filesystem":"self.version","symfony/finder":"self.version","symfony/form":"self.version","symfony/framework-bundle":"self.version","symfony/http-foundation":"self.version","symfony/http-kernel":"self.version","symfony/intl":"self.version","symfony/locale":"self.version","symfony/monolog-bridge":"self.version","symfony/options-resolver":"self.version","symfony/process":"self.version","symfony/propel1-bridge":"self.version","symfony/property-access":"self.version","symfony/proxy-manager-bridge":"self.version","symfony/routing":"self.version","symfony/security":"self.version","symfony/security-bundle":"self.version","symfony/serializer":"self.version","symfony/stopwatch":"self.version","symfony/swiftmailer-bridge":"self.version","symfony/templating":"self.version","symfony/translation":"self.version","symfony/twig-bridge":"self.version","symfony/twig-bundle":"self.version","symfony/validator":"self.version","symfony/web-profiler-bundle":"self.version","symfony/yaml":"self.version"},"require-dev":{"doctrine/data-fixtures":"1.0.*","doctrine/dbal":"~2.2","doctrine/orm":"~2.2,>=2.2.3","ircmaxell/password-compat":"1.0.*","monolog/monolog":"~1.3","ocramius/proxy-manager":">=0.3.1,<0.4-dev","propel/propel1":"1.6.*"},"type":"library","extra":{"branch-alias":{"dev-master":"2.3-dev"}},"autoload":{"psr-0":{"Symfony\\":"src/"},"classmap":["src/Symfony/Component/HttpFoundation/Resources/stubs","src/Symfony/Component/Intl/Resources/stubs"],"files":["src/Symfony/Component/Intl/Resources/stubs/functions.php"]},"notification-url":"https://packagist.org/downloads/","license":["MIT"],"authors":[{"name":"Symfony Community","homepage":"http://symfony.com/contributors"},{"name":"Fabien Potencier","email":"fabien@symfony.com"}],"description":"The Symfony PHP framework","homepage":"http://symfony.com","keywords":["framework"],"time":"2013-06-11T11:46:38+00:00"},{"name":"twig/twig","version":"v1.35.0","source":{"type":"git","url":"https://github.com/twigphp/Twig.git","reference":"daa657073e55b0a78cce8fdd22682fddecc6385f"},"dist":{"type":"zip","url":"https://api.github.com/repos/twigphp/Twig/zipball/daa657073e55b0a78cce8fdd22682fddecc6385f","reference":"daa657073e55b0a78cce8fdd22682fddecc6385f","shasum":""},"require":{"php":">=5.3.3"},"require-dev":{"psr/container":"^1.0","symfony/debug":"~2.7","symfony/phpunit-bridge":"~3.3@dev"},"type":"library","extra":{"branch-alias":{"dev-master":"1.35-dev"}},"autoload":{"psr-0":{"Twig_":"lib/"},"psr-4":{"Twig\\":"src/"}},"notification-url":"https://packagist.org/downloads/","license":["BSD-3-Clause"],"authors":[{"name":"Fabien Potencier","email":"fabien@symfony.com","homepage":"http://fabien.potencier.org","role":"Lead Developer"},{"name":"Armin Ronacher","email":"armin.ronacher@active-4.com","role":"Project Founder"},{"name":"Twig Team","homepage":"http://twig.sensiolabs.org/contributors","role":"Contributors"}],"description":"Twig, the flexible, fast, and secure template language for PHP","homepage":"http://twig.sensiolabs.org","keywords":["templating"],"time":"2017-09-27T18:06:46+00:00"},{"name":"yiisoft/yii","version":"1.1.14","source":{"type":"git","url":"https://github.com/yiisoft/yii.git","reference":"f0fee98ee84f70f1f3652f65562c9670e919cb4e"},"dist":{"type":"zip","url":"https://api.github.com/repos/yiisoft/yii/zipball/f0fee98ee84f70f1f3652f65562c9670e919cb4e","reference":"f0fee98ee84f70f1f3652f65562c9670e919cb4e","shasum":""},"require":{"php":">=5.1.0"},"bin":["framework/yiic"],"type":"library","notification-url":"https://packagist.org/downloads/","license":["BSD-3-Clause"],"authors":[{"name":"Qiang Xue","email":"qiang.xue@gmail.com","homepage":"http://www.yiiframework.com/","role":"Founder and project lead"},{"name":"Alexander Makarov","email":"sam@rmcreative.ru","homepage":"http://rmcreative.ru/","role":"Core framework development"},{"name":"Maurizio Domba","homepage":"http://mdomba.info/","role":"Core framework development"},{"name":"Carsten Brandt","email":"mail@cebe.cc","homepage":"http://cebe.cc/","role":"Core framework development"},{"name":"Wei Zhuo","email":"weizhuo@gmail.com","role":"Project site maintenance and development"},{"name":"Sebastián Thierer","email":"sebas@artfos.com","role":"Component development"},{"name":"Jeffrey Winesett","email":"jefftulsa@gmail.com","role":"Documentation and marketing"},{"name":"Timur Ruziev","email":"resurtm@gmail.com","homepage":"http://resurtm.com/","role":"Core framework development"},{"name":"Paul Klimov","email":"klimov.paul@gmail.com","role":"Core framework development"}],"description":"Yii Web Programming Framework","homepage":"http://www.yiiframework.com/","keywords":["framework","yii"],"time":"2013-08-12T00:12:08+00:00"},{"name":"zendframework/zendframework","version":"2.1.0","source":{"type":"git","url":"https://github.com/zendframework/zendframework.git","reference":"345a8cbedbe8de8a25bf18579fe54d169ac5075a"},"dist":{"type":"zip","url":"https://api.github.com/repos/zendframework/zendframework/zipball/345a8cbedbe8de8a25bf18579fe54d169ac5075a","reference":"345a8cbedbe8de8a25bf18579fe54d169ac5075a","shasum":""},"require":{"php":">=5.3.3"},"replace":{"zendframework/zend-authentication":"self.version","zendframework/zend-barcode":"self.version","zendframework/zend-cache":"self.version","zendframework/zend-captcha":"self.version","zendframework/zend-code":"self.version","zendframework/zend-config":"self.version","zendframework/zend-console":"self.version","zendframework/zend-crypt":"self.version","zendframework/zend-db":"self.version","zendframework/zend-debug":"self.version","zendframework/zend-di":"self.version","zendframework/zend-dom":"self.version","zendframework/zend-escaper":"self.version","zendframework/zend-eventmanager":"self.version","zendframework/zend-feed":"self.version","zendframework/zend-file":"self.version","zendframework/zend-filter":"self.version","zendframework/zend-form":"self.version","zendframework/zend-http":"self.version","zendframework/zend-i18n":"self.version","zendframework/zend-inputfilter":"self.version","zendframework/zend-json":"self.version","zendframework/zend-ldap":"self.version","zendframework/zend-loader":"self.version","zendframework/zend-log":"self.version","zendframework/zend-mail":"self.version","zendframework/zend-math":"self.version","zendframework/zend-memory":"self.version","zendframework/zend-mime":"self.version","zendframework/zend-modulemanager":"self.version","zendframework/zend-mvc":"self.version","zendframework/zend-navigation":"self.version","zendframework/zend-paginator":"self.version","zendframework/zend-permissions-acl":"self.version","zendframework/zend-permissions-rbac":"self.version","zendframework/zend-progressbar":"self.version","zendframework/zend-serializer":"self.version","zendframework/zend-server":"self.version","zendframework/zend-servicemanager":"self.version","zendframework/zend-session":"self.version","zendframework/zend-soap":"self.version","zendframework/zend-stdlib":"self.version","zendframework/zend-tag":"self.version","zendframework/zend-test":"self.version","zendframework/zend-text":"self.version","zendframework/zend-uri":"self.version","zendframework/zend-validator":"self.version","zendframework/zend-version":"self.version","zendframework/zend-view":"self.version","zendframework/zend-xmlrpc":"self.version"},"require-dev":{"doctrine/common":">=2.1","phpunit/phpunit":"3.7.*"},"suggest":{"doctrine/common":"Doctrine\\Common >=2.1 for annotation features","ext-intl":"ext/intl for i18n features","pecl-weakref":"Implementation of weak references for Zend\\Stdlib\\CallbackHandler","zendframework/zendpdf":"ZendPdf for creating PDF representations of barcodes","zendframework/zendservice-recaptcha":"ZendService\\ReCaptcha for rendering ReCaptchas in Zend\\Captcha and/or Zend\\Form"},"bin":["bin/classmap_generator.php"],"type":"library","extra":{"branch-alias":{"dev-master":"2.1-dev","dev-develop":"2.2-dev"}},"autoload":{"psr-0":{"Zend\\":"library/","ZendTest\\":"tests/"}},"notification-url":"https://packagist.org/downloads/","license":["BSD-3-Clause"],"description":"Zend Framework 2","homepage":"http://framework.zend.com/","keywords":["framework","zf2"],"time":"2013-01-30T16:46:21+00:00"}],"packages-dev":[],"aliases":[],"minimum-stability":"stable","stability-flags":[],"prefer-stable":false,"prefer-lowest":false,"platform":{"php":">=5.3.2"},"platform-dev":[]}',
                  },
                ],
                target: {
                  contents:
                    '{"name": "vulnerable/project","description": "A sample vulnerable project","require": {"php": ">=5.3.2","symfony/symfony": "v2.3.1","yiisoft/yii": "1.1.14","zendframework/zendframework": "2.1.0","aws/aws-sdk-php": "3.0.0","doctrine/common": "2.5.0"}}',
                },
              },
            },
          ],
        }),
      ),
    ),
  postTestDepGraph: oc
    .route({
      method: 'POST',
      path: '/test/dep-graph',
      tags: ['Test'],
      summary: 'Test Dep Graph',
      description:
        'Use this endpoint to find issues in a [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata).',
    })
    .input(
      v.object({
        org: v.optional(v.string()),
        depGraph: v.pipe(
          v.object({
            graph: v.pipe(
              v.object({
                nodes: v.pipe(v.array(v.any()), v.description('Array of node objects.')),
                rootNodeId: v.pipe(v.string(), v.description('Root node id.')),
              }),
              v.description(
                'Graph object references each pkg and how they depend on each other through the deps property.',
              ),
            ),
            pkgManager: v.pipe(
              v.object({
                name: v.pipe(v.string(), v.description('Package manager name.')),
                repositories: v.optional(
                  v.pipe(
                    v.array(v.any()),
                    v.description(
                      'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
                    ),
                  ),
                ),
              }),
              v.description('Package manager information.'),
            ),
            pkgs: v.pipe(v.array(v.any()), v.description('Array of package dependencies.')),
            schemaVersion: v.pipe(
              v.string(),
              v.description('Snyk DepGraph library schema version.'),
            ),
          }),
          v.description(
            'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
          ),
        ),
      }),
    ),
  postTestGolangdep: oc
    .route({
      method: 'POST',
      path: '/test/golangdep',
      tags: ['Test'],
      summary: 'Test Gopkg.toml & Gopkg.lock File',
      description:
        'You can test your Go dep packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `Gopkg.toml` and a `Gopkg.lock`.',
    })
    .input(
      v.object({
        org: v.optional(v.string()),
        encoding: v.optional(
          v.pipe(
            v.optional(v.picklist(['plain', 'base64']), 'base64'),
            v.description('the encoding for the manifest files sent.'),
          ),
        ),
        files: v.pipe(
          v.object({
            additional: v.pipe(
              v.array(v.any()),
              v.description('a lockfile encoded according the the "encoding" field.'),
            ),
            target: v.pipe(
              v.partial(v.object({ contents: v.string() })),
              v.description('the `Gopkg.toml` file, encoded according the the "encoding" field.'),
            ),
          }),
          v.description('The manifest files:'),
        ),
      }),
    ),
  postTestGovendor: oc
    .route({
      method: 'POST',
      path: '/test/govendor',
      tags: ['Test'],
      summary: 'Test vendor.json File',
      description:
        'You can test your Go vendor packages for issues according to their manifest file using this action. It takes a JSON object containing a "target" `vendor.json`.',
    })
    .input(
      v.pipe(
        v.object({
          encoding: v.pipe(
            v.optional(v.picklist(['plain', 'base64']), 'base64'),
            v.description('the encoding for the manifest files sent.'),
          ),
          files: v.pipe(
            v.object({
              target: v.pipe(
                v.partial(v.object({ contents: v.string() })),
                v.description(
                  'the `vendor.json` file, encoded according the the "encoding" field.',
                ),
              ),
            }),
            v.description('The manifest files:'),
          ),
        }),
        v.metadata({
          examples: [
            {
              encoding: 'base64',
              files: {
                target: {
                  contents:
                    '{\\"comment\\":\\"\\",\\"ignore\\":\\"test\\",\\"package\\":[{\\"checksumSHA1\\":\\"o/3cn04KAiwC7NqNVvmfVTD+hgA=\\",\\"path\\":\\"github.com/Microsoft/go-winio\\",\\"revision\\":\\"78439966b38d69bf38227fbf57ac8a6fee70f69a\\",\\"revisionTime\\":\\"2017-08-04T20:09:54Z\\"},{\\"checksumSHA1\\":\\"GqIrOttKaO7k6HIaHQLPr3cY7rY=\\",\\"path\\":\\"github.com/containerd/continuity/pathdriver\\",\\"revision\\":\\"617902de2ab5e18974efd88a58eeef67ac82d127\\",\\"revisionTime\\":\\"2017-09-25T16:43:31Z\\"},{\\"checksumSHA1\\":\\"ndnAFCfsGC3upNQ6jAEwzxcurww=\\",\\"path\\":\\"github.com/docker/docker/pkg/longpath\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"IVWozKA/coqhti24Ss2b1nLrTSg=\\",\\"path\\":\\"github.com/docker/docker/pkg/mount\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"YdUAOhhc/C0zu+eYrJOJjDwr1/4=\\",\\"path\\":\\"github.com/docker/docker/pkg/symlink\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"UEMAKQqAyL9hs6RWxesQuYMQ3+I=\\",\\"path\\":\\"github.com/docker/docker/pkg/system\\",\\"revision\\":\\"74a084162ce544fe995715ba47aa84d3d75b95c1\\",\\"revisionTime\\":\\"2017-09-26T16:09:50Z\\"},{\\"checksumSHA1\\":\\"UmXGieuTJQOzJPspPJTVKKKMiUA=\\",\\"path\\":\\"github.com/docker/go-units\\",\\"revision\\":\\"0dadbb0345b35ec7ef35e228dabb8de89a65bf52\\",\\"revisionTime\\":\\"2017-01-27T09:51:30Z\\"},{\\"checksumSHA1\\":\\"RCARG9BoOH6jwbqnuix2Ne3K26w=\\",\\"path\\":\\"github.com/docker/libcontainer\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"OVGl5SGmF1HZmaG6JRmkyWiycYA=\\",\\"path\\":\\"github.com/docker/libcontainer/cgroups\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"q56oWh80PeIBiE/8nQ/Emz18ZZ8=\\",\\"path\\":\\"github.com/docker/libcontainer/cgroups/fs\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"3NQtWwKOT4BlnSWn0tTsy/N+XhU=\\",\\"path\\":\\"github.com/docker/libcontainer/console\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"WPIuCuWS1RkrGCHBRZuOJku7ZBc=\\",\\"path\\":\\"github.com/docker/libcontainer/devices\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"HLo2E8AWKNCwE2p7ndEkKc4SPnM=\\",\\"path\\":\\"github.com/docker/libcontainer/label\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"KYcr4bHkervvLS5wuH9w1+EhflY=\\",\\"path\\":\\"github.com/docker/libcontainer/mount\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"tvHnvhbm17pLR/fA2WXWYlY9aDs=\\",\\"path\\":\\"github.com/docker/libcontainer/mount/nodes\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"k9+kwIouq8vqmodLrGFp+9I7Jxs=\\",\\"path\\":\\"github.com/docker/libcontainer/netlink\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"ndpCrSi/XKZNCCrkjpQ2cgMIxKA=\\",\\"path\\":\\"github.com/docker/libcontainer/network\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"cfgnX7wKfSHOJ4mbhKyjAWizl+s=\\",\\"path\\":\\"github.com/docker/libcontainer/selinux\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"M7/2WUk1uzgdqc5Ce/k9UcSyv1M=\\",\\"path\\":\\"github.com/docker/libcontainer/system\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"2ZMmNaPI3TM4WyMjCw+h1jErSr0=\\",\\"path\\":\\"github.com/docker/libcontainer/utils\\",\\"revision\\":\\"53eca435e63db58b06cf796d3a9326db5fd42253\\",\\"revisionTime\\":\\"2014-12-02T23:28:38Z\\",\\"version\\":\\"v1.4\\",\\"versionExact\\":\\"v1.4.0\\"},{\\"checksumSHA1\\":\\"rJab1YdNhQooDiBWNnt7TLWPyBU=\\",\\"path\\":\\"github.com/pkg/errors\\",\\"revision\\":\\"2b3a18b5f0fb6b4f9190549597d3f962c02bc5eb\\",\\"revisionTime\\":\\"2017-09-10T13:46:14Z\\"},{\\"checksumSHA1\\":\\"BYvROBsiyAXK4sq6yhDe8RgT4LM=\\",\\"path\\":\\"github.com/sirupsen/logrus\\",\\"revision\\":\\"89742aefa4b206dcf400792f3bd35b542998eb3b\\",\\"revisionTime\\":\\"2017-08-22T13:27:46Z\\"},{\\"checksumSHA1\\":\\"nqWNlnMmVpt628zzvyo6Yv2CX5Q=\\",\\"path\\":\\"golang.org/x/crypto/ssh/terminal\\",\\"revision\\":\\"847319b7fc94cab682988f93da778204da164588\\",\\"revisionTime\\":\\"2017-08-18T09:57:21Z\\"},{\\"checksumSHA1\\":\\"uggjqMBFNJd11oNco2kbkAT641w=\\",\\"path\\":\\"golang.org/x/sys/unix\\",\\"revision\\":\\"429f518978ab01db8bb6f44b66785088e7fba58b\\",\\"revisionTime\\":\\"2017-09-20T21:38:28Z\\"},{\\"checksumSHA1\\":\\"pBPFzDGt3AVSRffB7ffiUnruFUk=\\",\\"path\\":\\"golang.org/x/sys/windows\\",\\"revision\\":\\"429f518978ab01db8bb6f44b66785088e7fba58b\\",\\"revisionTime\\":\\"2017-09-20T21:38:28Z\\"},{\\"checksumSHA1\\":\\"o5NrWoSkC+ugoK9D6ragLSrXHw0=\\",\\"path\\":\\"gopkg.in/square/go-jose.v2\\",\\"revision\\":\\"296c7f1463ec9b712176dc804dea0173d06dc728\\",\\"revisionTime\\":\\"2016-11-17T00:42:38Z\\",\\"version\\":\\"v2.0\\",\\"versionExact\\":\\"v2.0.1\\"},{\\"checksumSHA1\\":\\"j94zYNLTvPSnfnqVKJ4LUf++uX4=\\",\\"path\\":\\"gopkg.in/square/go-jose.v2/cipher\\",\\"revision\\":\\"296c7f1463ec9b712176dc804dea0173d06dc728\\",\\"revisionTime\\":\\"2016-11-17T00:42:38Z\\",\\"version\\":\\"v2.0\\",\\"versionExact\\":\\"v2.0.1\\"},{\\"checksumSHA1\\":\\"JFun0lWY9eqd80Js2iWsehu1gc4=\\",\\"path\\":\\"gopkg.in/square/go-jose.v2/json\\",\\"revision\\":\\"296c7f1463ec9b712176dc804dea0173d06dc728\\",\\"revisionTime\\":\\"2016-11-17T00:42:38Z\\",\\"version\\":\\"v2.0\\",\\"versionExact\\":\\"v2.0.1\\"}],\\"rootPath\\":\\"with-vuln\\"}',
                },
              },
            },
          ],
        }),
      ),
    ),
  postTestGradle: oc
    .route({
      method: 'POST',
      path: '/test/gradle',
      tags: ['Test'],
      summary: 'Test gradle file',
      description:
        'You can test your Gradle packages for issues according to their manifest file using this action. It takes a JSON object containing the "target" `build.gradle`.',
    })
    .input(
      v.pipe(
        v.object({
          encoding: v.pipe(
            v.optional(v.picklist(['plain', 'base64']), 'base64'),
            v.description('the encoding for the manifest files sent.'),
          ),
          files: v.pipe(
            v.object({
              target: v.pipe(
                v.object({
                  contents: v.pipe(
                    v.string(),
                    v.description(
                      'The contents of the file, encoded according to the `encoding` field.',
                    ),
                  ),
                }),
                v.description('the manifest file, encoded according the the "encoding" field.'),
              ),
            }),
            v.description('The manifest files:'),
          ),
        }),
        v.metadata({
          examples: [
            {
              encoding: 'base64',
              files: { target: { contents: "dependencies { compile 'axis:axis:1.4' }" } },
            },
          ],
        }),
      ),
    ),
  getTestGradleGroupNameVersion: oc
    .route({
      method: 'GET',
      path: '/test/gradle/{group}/{name}/{version}',
      tags: ['Test'],
      summary: 'Test for issues in a public package by group, name and version',
      description:
        'You can test `gradle` packages for issues according to their group, name and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository. See "Maven" above for details.',
    })
    .input(
      v.object({
        group: v.string(),
        name: v.string(),
        version: v.string(),
        org: v.optional(v.string()),
        repository: v.optional(v.string()),
      }),
    ),
  postTestMaven: oc
    .route({
      method: 'POST',
      path: '/test/maven',
      tags: ['Test'],
      summary: 'Test maven file',
      description:
        'You can test your Maven packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `pom.xml`.\n\nAdditional manifest files, if they are needed, like parent `pom.xml` files, child poms, etc., according the the definitions in the target `pom.xml` file, should be supplied in the `additional` body parameter.',
    })
    .input(
      v.object({
        org: v.optional(v.string()),
        repository: v.optional(v.string()),
        encoding: v.optional(
          v.pipe(
            v.optional(v.picklist(['plain', 'base64']), 'base64'),
            v.description('the encoding for the manifest files sent.'),
          ),
        ),
        files: v.pipe(
          v.object({
            additional: v.optional(
              v.pipe(
                v.array(v.any()),
                v.description(
                  'additional manifest files (if needed), encoded according the the "encoding" field.',
                ),
              ),
            ),
            target: v.pipe(
              v.object({
                contents: v.pipe(
                  v.string(),
                  v.description(
                    'The contents of the file, encoded according to the `encoding` field.',
                  ),
                ),
              }),
              v.description(
                'the main/root manifest file, encoded according the the "encoding" field.',
              ),
            ),
          }),
          v.description('The manifest files:'),
        ),
      }),
    ),
  getTestMavenGroupIdArtifactIdVersion: oc
    .route({
      method: 'GET',
      path: '/test/maven/{groupId}/{artifactId}/{version}',
      tags: ['Test'],
      summary: 'Test for issues in a public package by group id, artifact id and version',
      description:
        'You can test `maven` packages for issues according to their [coordinates](https://maven.apache.org/pom.html#Maven_Coordinates): group ID, artifact ID and version. The repository hosting the package may also be customized (see the `repository` query parameter).',
    })
    .input(
      v.object({
        groupId: v.string(),
        artifactId: v.string(),
        version: v.string(),
        org: v.optional(v.string()),
        repository: v.optional(v.string()),
      }),
    ),
  postTestNpm: oc
    .route({
      method: 'POST',
      path: '/test/npm',
      tags: ['Test'],
      summary: 'Test package.json & package-lock.json File',
      description:
        'You can test your npm packages for issues according to their manifest file & optional lockfile using this action. It takes a JSON object containing a "target" `package.json` and optionally a `package-lock.json`.',
    })
    .input(
      v.pipe(
        v.object({
          encoding: v.pipe(
            v.optional(v.picklist(['plain', 'base64']), 'base64'),
            v.description('the encoding for the manifest files sent.'),
          ),
          files: v.pipe(
            v.object({
              additional: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description(
                    'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
                  ),
                ),
              ),
              target: v.pipe(
                v.object({
                  contents: v.pipe(
                    v.string(),
                    v.description('the contents of `package.json` as a string.'),
                  ),
                }),
                v.description(
                  'the `package.json` file, encoded according the the "encoding" field.',
                ),
              ),
            }),
            v.description('The manifest files:'),
          ),
        }),
        v.metadata({
          examples: [
            {
              encoding: 'base64',
              files: {
                additional: [
                  {
                    contents:
                      'eyAibmFtZSI6ICJzaGFsbG93LWdvb2YiLCAidmVyc2lvbiI6ICIwLjAuMSIsICJsb2NrZmlsZVZlcnNpb24iOiAxLCAicmVxdWlyZXMiOiB0cnVlLCAiZGVwZW5kZW5jaWVzIjogeyAibm9kZS11dWlkIjogeyAidmVyc2lvbiI6ICIxLjQuMCIsICJyZXNvbHZlZCI6ICJodHRwczovL3JlZ2lzdHJ5Lm5wbWpzLm9yZy9ub2RlLXV1aWQvLS9ub2RlLXV1aWQtMS40LjAudGd6IiwgImludGVncml0eSI6ICJzaGExLUIvbXlNM1Z5LzJKMXgzWGgxSVVUODZSZGVtVT0iIH0sICJxcyI6IHsgInZlcnNpb24iOiAiMC4wLjYiLCAicmVzb2x2ZWQiOiAiaHR0cHM6Ly9yZWdpc3RyeS5ucG1qcy5vcmcvcXMvLS9xcy0wLjAuNi50Z3oiLCAiaW50ZWdyaXR5IjogInNoYTEtU0JaWnQrVy9hbDZvbUFFTjVhN1RYclJwNFNRPSIgfSB9IH0K',
                  },
                ],
                target: {
                  contents:
                    'eyAibmFtZSI6ICJzaGFsbG93LWdvb2YiLCAidmVyc2lvbiI6ICIwLjAuMSIsICJkZXNjcmlwdGlvbiI6ICJBIHZ1bG5lcmFibGUgZGVtbyBhcHBsaWNhdGlvbiIsICJob21lcGFnZSI6ICJodHRwczovL3NueWsuaW8vIiwgInJlcG9zaXRvcnkiOiB7ICJ0eXBlIjogImdpdCIsICJ1cmwiOiAiaHR0cHM6Ly9naXRodWIuY29tL1NueWsvc2hhbGxvdy1nb29mIiB9LCAiZGVwZW5kZW5jaWVzIjogeyAibm9kZS11dWlkIjogIjEuNC4wIiwgInFzIjogIjAuMC42IiB9IH0K',
                },
              },
            },
          ],
        }),
      ),
    ),
  getTestNpmPackageNameVersion: oc
    .route({
      method: 'GET',
      path: '/test/npm/{packageName}/{version}',
      tags: ['Test'],
      summary: 'Test for issues in a public package by name and version',
      description: 'You can test `npm` packages for issues according to their name and version.',
    })
    .input(v.object({ packageName: v.string(), version: v.string(), org: v.optional(v.string()) })),
  postTestPip: oc
    .route({
      method: 'POST',
      path: '/test/pip',
      tags: ['Test'],
      summary: 'Test requirements.txt file',
      description:
        'You can test your pip packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `requirements.txt`.',
    })
    .input(
      v.pipe(
        v.object({
          encoding: v.pipe(
            v.optional(v.picklist(['plain', 'base64']), 'base64'),
            v.description('the encoding for the manifest files sent.'),
          ),
          files: v.pipe(
            v.object({
              target: v.pipe(
                v.object({
                  contents: v.pipe(
                    v.string(),
                    v.description(
                      'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
                    ),
                  ),
                }),
                v.description(
                  'the `requirements.txt` file, encoded according the the "encoding" field.',
                ),
              ),
            }),
            v.description('The manifest files:'),
          ),
        }),
        v.metadata({
          examples: [
            {
              encoding: 'base64',
              files: { target: { contents: 'supervisor==3.1\\noauth2==1.5.211' } },
            },
          ],
        }),
      ),
    ),
  getTestPipPackageNameVersion: oc
    .route({
      method: 'GET',
      path: '/test/pip/{packageName}/{version}',
      tags: ['Test'],
      summary: 'Test for issues in a public package by name and version',
      description: 'You can test `pip` packages for issues according to their name and version.',
    })
    .input(v.object({ packageName: v.string(), version: v.string(), org: v.optional(v.string()) })),
  postTestRubygems: oc
    .route({
      method: 'POST',
      path: '/test/rubygems',
      tags: ['Test'],
      summary: 'Test gemfile.lock file',
      description:
        'You can test your rubygems applications for issues according to their lockfile using this action. It takes a JSON object containing a the "target" `Gemfile.lock`.',
    })
    .input(
      v.pipe(
        v.object({
          encoding: v.pipe(
            v.optional(v.picklist(['plain', 'base64']), 'base64'),
            v.description('the encoding for the manifest files sent.'),
          ),
          files: v.pipe(
            v.object({
              target: v.pipe(
                v.object({
                  contents: v.pipe(
                    v.string(),
                    v.description('the contents of `Gemfile.lock` as a string.'),
                  ),
                }),
                v.description(
                  'the `Gemfile.lock` file, encoded according the the "encoding" field.',
                ),
              ),
            }),
            v.description('The manifest files:'),
          ),
        }),
        v.metadata({
          examples: [
            {
              encoding: 'base64',
              files: {
                target: {
                  contents:
                    'GEM\\n remote: http://rubygems.org/\\n specs:\\n actionpack (4.2.5)\\n actionview (= 4.2.5)\\n activesupport (= 4.2.5)\\n rack (~> 1.6)\\n rack-test (~> 0.6.2)\\n rails-dom-testing (~> 1.0, >= 1.0.5)\\n rails-html-sanitizer (~> 1.0, >= 1.0.2)\\n actionview (4.2.5)\\n activesupport (= 4.2.5)\\n builder (~> 3.1)\\n erubis (~> 2.7.0)\\n rails-dom-testing (~> 1.0, >= 1.0.5)\\n rails-html-sanitizer (~> 1.0, >= 1.0.2)\\n activesupport (4.2.5)\\n i18n (~> 0.7)\\n json (~> 1.7, >= 1.7.7)\\n minitest (~> 5.1)\\n thread_safe (~> 0.3, >= 0.3.4)\\n tzinfo (~> 1.1)\\n builder (3.2.2)\\n erubis (2.7.0)\\n haml (3.1.4)\\n httparty (0.8.1)\\n multi_json\\n multi_xml\\n i18n (0.7.0)\\n json (1.8.3)\\n loofah (2.0.3)\\n nokogiri (>= 1.5.9)\\n mini_portile2 (2.1.0)\\n minitest (5.9.1)\\n multi_json (1.12.1)\\n multi_xml (0.5.5)\\n nokogiri (1.6.8.1)\\n mini_portile2 (~> 2.1.0)\\n rack (1.6.4)\\n rack-protection (1.5.3)\\n rack\\n rack-test (0.6.3)\\n rack (>= 1.0)\\n rails-deprecated_sanitizer (1.0.3)\\n activesupport (>= 4.2.0.alpha)\\n rails-dom-testing (1.0.7)\\n activesupport (>= 4.2.0.beta, < 5.0)\\n nokogiri (~> 1.6.0)\\n rails-deprecated_sanitizer (>= 1.0.1)\\n rails-html-sanitizer (1.0.3)\\n loofah (~> 2.0)\\n sinatra (1.3.2)\\n rack (~> 1.3, >= 1.3.6)\\n rack-protection (~> 1.2)\\n tilt (~> 1.3, >= 1.3.3)\\n thread_safe (0.3.5)\\n tilt (1.4.1)\\n tzinfo (1.2.2)\\n thread_safe (~> 0.1)\\n \\n PLATFORMS\\n ruby\\n \\n DEPENDENCIES\\n actionpack\\n haml\\n httparty\\n sinatra\\n \\n BUNDLED WITH\\n 1.13.2',
                },
              },
            },
          ],
        }),
      ),
    ),
  getTestRubygemsGemNameVersion: oc
    .route({
      method: 'GET',
      path: '/test/rubygems/{gemName}/{version}',
      tags: ['Test'],
      summary: 'Test for issues in a public gem by name and version',
      description:
        'You can test `rubygems` packages for issues according to their name and version.',
    })
    .input(v.object({ gemName: v.string(), version: v.string(), org: v.optional(v.string()) })),
  postTestSbt: oc
    .route({
      method: 'POST',
      path: '/test/sbt',
      tags: ['Test'],
      summary: 'Test sbt file',
      description:
        'You can test your `sbt` packages for issues according to their manifest file using this action. It takes a JSON object containing a the "target" `build.sbt`.',
    })
    .input(
      v.pipe(
        v.object({
          encoding: v.pipe(
            v.optional(v.picklist(['plain', 'base64']), 'base64'),
            v.description('the encoding for the manifest files sent.'),
          ),
          files: v.pipe(
            v.object({
              target: v.pipe(
                v.object({
                  contents: v.pipe(
                    v.string(),
                    v.description(
                      'The contents of the file, encoded according to the `encoding` field.',
                    ),
                  ),
                }),
                v.description('the manifest file, encoded according the the "encoding" field.'),
              ),
            }),
            v.description('The manifest files:'),
          ),
        }),
        v.metadata({
          examples: [
            {
              encoding: 'base64',
              files: {
                target: {
                  contents:
                    '\\nname := \\"subsearch\\"\\n\\nassemblyJarName in assembly := s\\"subsearch-0.2.0.jar\\"\\n\\nscalaVersion := \\"2.11.8\\"\\n\\nscalacOptions ++= Seq(\\"-unchecked\\", \\"-deprecation\\")\\n\\nresolvers += Resolver.sonatypeRepo(\\"public\\")\\n\\nlibraryDependencies += \\"org.scalatest\\" % \\"scalatest_2.11\\" % \\"2.2.1\\" % \\"test\\"\\nlibraryDependencies += \\"org.scalamock\\" %% \\"scalamock-scalatest-support\\" % \\"3.2.2\\" % \\"test\\"\\nlibraryDependencies += \\"net.databinder.dispatch\\" %% \\"dispatch-core\\" % \\"0.11.2\\"\\nlibraryDependencies += \\"org.slf4j\\" % \\"slf4j-simple\\" % \\"1.6.6\\"\\nlibraryDependencies += \\"com.github.scopt\\" %% \\"scopt\\" % \\"3.4.0\\"\\nlibraryDependencies += \\"pl.project13.scala\\" %% \\"rainbow\\" % \\"0.2\\"\\nlibraryDependencies += \\"dnsjava\\" % \\"dnsjava\\" % \\"2.1.7\\"\\nlibraryDependencies += \\"com.typesafe.akka\\" %% \\"akka-actor\\" % \\"2.4.1\\"\\nlibraryDependencies += \\"org.scala-lang.modules\\" % \\"scala-jline\\" % \\"2.12.1\\"\\nlibraryDependencies += \\"net.ruippeixotog\\" %% \\"scala-scraper\\" % \\"1.0.0\\"',
                },
              },
            },
          ],
        }),
      ),
    ),
  getTestSbtGroupIdArtifactIdVersion: oc
    .route({
      method: 'GET',
      path: '/test/sbt/{groupId}/{artifactId}/{version}',
      tags: ['Test'],
      summary: 'Test for issues in a public package by group id, artifact id and version',
      description:
        'You can test `sbt` packages for issues according to their group ID, artifact ID and version. This is done via the maven endpoint (for Java), since the packages are hosted on maven central or a compatible repository. See "Maven" above for details.',
    })
    .input(
      v.object({
        groupId: v.string(),
        artifactId: v.string(),
        version: v.string(),
        org: v.optional(v.string()),
        repository: v.optional(v.string()),
      }),
    ),
  postTestYarn: oc
    .route({
      method: 'POST',
      path: '/test/yarn',
      tags: ['Test'],
      summary: 'Test package.json & yarn.lock File',
      description:
        'You can test your yarn packages for issues according to their manifest file & lockfile using this action. It takes a JSON object containing a "target" `package.json` and a `yarn.lock`.',
    })
    .input(
      v.pipe(
        v.object({
          encoding: v.pipe(
            v.optional(v.picklist(['plain', 'base64']), 'plain'),
            v.description('the encoding for the manifest files sent.'),
          ),
          files: v.pipe(
            v.object({
              additional: v.optional(
                v.pipe(
                  v.array(v.any()),
                  v.description(
                    'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
                  ),
                ),
              ),
              target: v.pipe(
                v.object({
                  contents: v.pipe(
                    v.string(),
                    v.description('the contents of `package.json` as a string.'),
                  ),
                }),
                v.description(
                  'the `package.json` file, encoded according the the "encoding" field.',
                ),
              ),
            }),
            v.description('The manifest files:'),
          ),
        }),
        v.metadata({
          examples: [
            {
              encoding: 'plain',
              files: {
                additional: [
                  {
                    contents:
                      '# THIS IS AN AUTOGENERATED FILE. DO NOT EDIT THIS FILE DIRECTLY.\\r\\n# yarn lockfile v1\\r\\n\\r\\n\\r\\nnode-uuid@1.4.0:\\r\\n  version \\"1.4.0\\"\\r\\n  resolved \\"https:\\/\\/registry.yarnpkg.com\\/node-uuid\\/-\\/node-uuid-1.4.0.tgz#07f9b2337572ff6275c775e1d48513f3a45d7a65\\"\\r\\n  integrity sha1-B\\/myM3Vy\\/2J1x3Xh1IUT86RdemU=\\r\\n\\r\\nqs@0.0.6:\\r\\n  version \\"0.0.6\\"\\r\\n  resolved \\"https:\\/\\/registry.yarnpkg.com\\/qs\\/-\\/qs-0.0.6.tgz#481659b7e5bf6a5ea898010de5aed35eb469e124\\"\\r\\n  integrity sha1-SBZZt+W\\/al6omAEN5a7TXrRp4SQ=\\r\\n',
                  },
                ],
                target: {
                  contents:
                    '{ "name": "shallow-goof", "version": "0.0.1", "description": "A vulnerable demo application", "homepage": "https://snyk.io/", "repository": { "type": "git", "url": "https://github.com/Snyk/shallow-goof" }, "dependencies": { "node-uuid": "1.4.0", "qs": "0.0.6" } }',
                },
              },
            },
          ],
        }),
      ),
    ),
  getUserMe: oc.route({
    method: 'GET',
    path: '/user/me',
    tags: ['Users'],
    summary: 'Get My Details',
  }),
  getUserMeNotificationSettingsOrgOrgId: oc
    .route({
      method: 'GET',
      path: '/user/me/notification-settings/org/{orgId}',
      tags: ['Users'],
      summary: 'Get organization notification settings',
    })
    .input(v.object({ orgId: v.string() })),
  putUserMeNotificationSettingsOrgOrgId: oc
    .route({
      method: 'PUT',
      path: '/user/me/notification-settings/org/{orgId}',
      tags: ['Users'],
      summary: 'Modify organization notification settings',
    })
    .input(
      v.object({
        orgId: v.string(),
        'new-issues-remediations': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            issueSeverity: v.pipe(
              v.picklist(['all', 'high']),
              v.description(
                'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
            issueType: v.pipe(
              v.picklist(['all', 'vuln', 'license', 'none']),
              v.description(
                'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
          }),
        ),
        'project-imported': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          }),
        ),
        'test-limit': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          }),
        ),
        'weekly-report': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
          }),
        ),
      }),
    ),
  getUserMeNotificationSettingsOrgOrgIdProjectProjectId: oc
    .route({
      method: 'GET',
      path: '/user/me/notification-settings/org/{orgId}/project/{projectId}',
      tags: ['Users'],
      summary: 'Get project notification settings',
    })
    .input(v.object({ orgId: v.string(), projectId: v.string() })),
  putUserMeNotificationSettingsOrgOrgIdProjectProjectId: oc
    .route({
      method: 'PUT',
      path: '/user/me/notification-settings/org/{orgId}/project/{projectId}',
      tags: ['Users'],
      summary: 'Modify project notification settings',
    })
    .input(
      v.object({
        orgId: v.string(),
        projectId: v.string(),
        'new-issues-remediations': v.optional(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Whether notifications should be sent')),
            issueSeverity: v.pipe(
              v.picklist(['all', 'high']),
              v.description(
                'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
            issueType: v.pipe(
              v.picklist(['all', 'vuln', 'license', 'none']),
              v.description(
                'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              ),
            ),
          }),
        ),
      }),
    ),
  getUserUserId: oc
    .route({ method: 'GET', path: '/user/{userId}', tags: ['Users'], summary: 'Get User Details' })
    .input(v.object({ userId: v.string() })),
}
