import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postGroupGroupIdAudit: oc
    .route({
      method: 'POST',
      path: '/group/{groupId}/audit',
      tags: ['Audit logs'],
      summary: 'Get group level audit logs',
    })
    .input(
      type({
        groupId: type('string'),
        'from?': type('string'),
        'to?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortOrder?': type('string'),
        'filters?': type({
          'email?': type('string').describe(
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
          ),
          'event?': type
            .enumerated(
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
            )
            .describe(
              'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            ),
          'excludeEvent?': type
            .enumerated(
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
            )
            .describe(
              'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            ),
          'projectId?': type('string').describe('Will return only logs for this specific project.'),
          'userId?': type('string').describe(
            "User public ID. Will fetch only audit logs originated from this user's actions.",
          ),
        }),
      }),
    ),
  getGroupGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/group/{groupId}/members',
      tags: ['Groups'],
      summary: 'List all members in a group',
    })
    .input(type({ groupId: type('string') })),
  postGroupGroupIdOrgOrgIdMembers: oc
    .route({
      method: 'POST',
      path: '/group/{groupId}/org/{orgId}/members',
      tags: ['Groups'],
      summary: 'Add a member to an organization within a group',
    })
    .input(
      type({
        groupId: type('string'),
        orgId: type('string'),
        'role?': type('string').describe('The role of the user, "admin" or "collaborator".'),
        'userId?': type('string').describe('The id of the user.'),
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
      type({
        groupId: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'name?': type('string'),
      }),
    ),
  getGroupGroupIdRoles: oc
    .route({
      method: 'GET',
      path: '/group/{groupId}/roles',
      tags: ['Groups'],
      summary: 'List all roles in a group',
    })
    .input(type({ groupId: type('string') })),
  getGroupGroupIdSettings: oc
    .route({
      method: 'GET',
      path: '/group/{groupId}/settings',
      tags: ['Groups'],
      summary: 'View group settings',
    })
    .input(type({ groupId: type('string') })),
  putGroupGroupIdSettings: oc
    .route({
      method: 'PUT',
      path: '/group/{groupId}/settings',
      tags: ['Groups'],
      summary: 'Update group settings',
    })
    .input(type({ groupId: type('string') })),
  getGroupGroupIdTags: oc
    .route({
      method: 'GET',
      path: '/group/{groupId}/tags',
      tags: ['Groups'],
      summary: 'List all tags in a group',
    })
    .input(
      type({
        groupId: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
      type({
        groupId: type('string'),
        'force?': type('boolean').describe(
          'force delete tag that has entities (default is `false`).',
        ),
        'key?': type('string').describe('Valid tag key.'),
        'value?': type('string').describe('Valid tag value.'),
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
      type({
        'org?': type('string'),
        depGraph: type({
          graph: type({
            nodes: type('unknown[]').describe('Array of node objects.'),
            rootNodeId: type('string').describe(
              'Root node id. Note the root node name is used as your project name.',
            ),
          }).describe(
            'Graph object references each pkg and how they depend on each other through the deps property.',
          ),
          pkgManager: type({
            name: type('string').describe('Package manager name.'),
            'repositories?': type('unknown[]').describe(
              'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
            ),
          }).describe('Package manager information.'),
          pkgs: type('unknown[]').describe('Array of package dependencies.'),
          schemaVersion: type('string').describe('Snyk DepGraph library schema version.'),
        }).describe(
          'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
        ),
        'meta?': type({
          'targetFramework?': type('string').describe(
            'Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined.',
          ),
        }).describe('Project metadata'),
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
      type({
        'groupId?': type('string').describe(
          'The group ID. The `API_KEY` must have access to this group.',
        ),
        name: type('string').describe('The name of the new organization'),
        'sourceOrgId?': type('string').describe(
          'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
        ),
      }),
    ),
  deleteOrgOrgId: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}',
      tags: ['Organizations'],
      summary: 'Remove organization',
      successStatus: 204,
    })
    .input(type({ orgId: type('string') })),
  postOrgOrgIdAudit: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/audit',
      tags: ['Audit logs'],
      summary: 'Get organization level audit logs',
    })
    .input(
      type({
        orgId: type('string'),
        'from?': type('string'),
        'to?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortOrder?': type('string'),
        'filters?': type({
          'email?': type('string').describe(
            "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
          ),
          'event?': type
            .enumerated(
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
            )
            .describe(
              'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            ),
          'excludeEvent?': type
            .enumerated(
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
            )
            .describe(
              'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            ),
          'projectId?': type('string').describe('Will return only logs for this specific project.'),
          'userId?': type('string').describe(
            "User public ID. Will fetch only audit logs originated from this user's actions.",
          ),
        }),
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
      type({
        orgId: type('string'),
        'sortBy?': type("'projects' | 'dependency' | 'severity' | 'dependenciesWithIssues'"),
        'order?': type("'asc' | 'desc'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'filters?': type({
          'depStatus?': type('string').describe(
            'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
          ),
          'dependencies?': type('unknown').describe(
            'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
          ),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          'licenses?': type('unknown').describe('The list of license IDs to filter the results by'),
          'projects?': type('unknown').describe('The list of project IDs to filter the results by'),
          'severity?': type('unknown[]').describe('The severities to filter the results by'),
        }),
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
      type({
        orgId: type('string'),
        entitlementKey: type("'licenses' | 'reports' | 'fullVulnDB'"),
      }),
    ),
  getOrgOrgIdEntitlements: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/entitlements',
      tags: ['Entitlements'],
      summary: 'List all entitlements',
    })
    .input(type({ orgId: type('string') })),
  getOrgOrgIdIntegrations: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/integrations',
      tags: ['Integrations'],
      summary: 'List',
    })
    .input(type({ orgId: type('string') })),
  postOrgOrgIdIntegrations: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/integrations',
      tags: ['Integrations'],
      summary: 'Add new integration',
      description: 'Add new integration for given organization.',
    })
    .input(type({ orgId: type('string') })),
  putOrgOrgIdIntegrationsIntegrationId: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/integrations/{integrationId}',
      tags: ['Integrations'],
      summary: 'Update existing integration',
      description:
        "+ Update integration's credentials for given organization. Integration must be **not brokered**\n\n+ Enable or disable brokered integration for given organization. *Credentials required for disabling brokered integration*\n\nExamples in right section:\n\n1. Set up a broker for an existing integration\n\n2. Update credentials for an existing non-brokered integration\n\n3. Disable broker for an existing integration",
    })
    .input(type({ orgId: type('string'), integrationId: type('string') })),
  deleteOrgOrgIdIntegrationsIntegrationIdAuthentication: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/integrations/{integrationId}/authentication',
      tags: ['Integrations'],
      summary: 'Delete credentials',
      description:
        'Removes any credentials set for this integration. If this is a brokered connection the operation will have no effect.',
    })
    .input(type({ orgId: type('string'), integrationId: type('string') })),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionToken: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/integrations/{integrationId}/authentication/provision-token',
      tags: ['Integrations'],
      summary: 'Provision new broker token',
      description:
        'Issue a new and unique provisional broker token for the brokered integration.\n\nUsed for zero down-time token rotation with the Snyk Broker. Once provisioned, the token can be used to initialize a new broker client before using the switch API to update the token in use by the integration.\n\nThe new provisional token will fail to be created if the integration, or any other integration in the same group, already has one provisioned.',
    })
    .input(type({ orgId: type('string'), integrationId: type('string') })),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchToken: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/integrations/{integrationId}/authentication/switch-token',
      tags: ['Integrations'],
      summary: 'Switch between broker tokens',
      description:
        'Switch the existing broker token with the provisioned token for this integration and any other in the same group.\nOnly perform this action when you have a Broker client running with the provisioned token.\nThis action will fail if there is no token provisioned for this integration or any integration in the same group.',
    })
    .input(type({ orgId: type('string'), integrationId: type('string') })),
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
      type({
        orgId: type('string'),
        integrationId: type('string'),
        destinationOrgPublicId: type('string').describe(
          'The organization public ID. The `API_KEY` must have access to this organization.',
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
    .input(type({ orgId: type('string'), integrationId: type('string') })),
  getOrgOrgIdIntegrationsIntegrationIdImportJobId: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/integrations/{integrationId}/import/{jobId}',
      tags: ['Import Projects'],
      summary: 'Get import job details',
    })
    .input(type({ orgId: type('string'), integrationId: type('string'), jobId: type('string') })),
  getOrgOrgIdIntegrationsIntegrationIdSettings: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/integrations/{integrationId}/settings',
      tags: ['Integrations'],
      summary: 'Retrieve',
    })
    .input(type({ orgId: type('string'), integrationId: type('string') })),
  putOrgOrgIdIntegrationsIntegrationIdSettings: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/integrations/{integrationId}/settings',
      tags: ['Integrations'],
      summary: 'Update',
    })
    .input(
      type({
        orgId: type('string'),
        integrationId: type('string'),
        'autoDepUpgradeEnabled?': type('boolean').describe(
          'Defines if the functionality is enabled',
        ),
        'autoDepUpgradeIgnoredDependencies?': type('unknown[]').describe(
          'A list of strings defining what dependencies should be ignored',
        ),
        'autoDepUpgradeLimit?': type('number').describe(
          'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
        ),
        'autoDepUpgradeMinAge?': type('number').describe(
          'The age (in days) that an automatic dependency check is valid for',
        ),
        'autoRemediationPrs?': type({
          'backlogPrsEnabled?': type('boolean').describe(
            'If true, allows automatic remediation of prioritized backlog issues',
          ),
          'freshPrsEnabled?': type('boolean').describe(
            'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
          ),
          'usePatchRemediation?': type('boolean').describe(
            'If true, allows using patched remediation',
          ),
        }).describe('Defines automatic remediation policies'),
        'dockerfileSCMEnabled?': type('boolean').describe(
          'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
        ),
        'manualRemediationPrs?': type({
          'usePatchRemediation?': type('boolean').describe(
            'If true, allows using patched remediation',
          ),
        }).describe('Defines manual remediation policies'),
        'pullRequestAssignment?': type({
          'assignees?': type('unknown[]').describe(
            "an array of usernames that have contributed to the organization's project(s).",
          ),
          'enabled?': type('boolean').describe(
            "if the organization's project(s) will assign Snyk pull requests.",
          ),
          'type?': type("'auto' | 'manual'").describe(
            'a string representing the type of assignment your projects require.',
          ),
        }).describe('assign Snyk pull requests'),
        'pullRequestFailOnAnyVulns?': type('boolean').describe(
          'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
        ),
        'pullRequestFailOnlyForHighSeverity?': type('boolean').describe(
          'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
        ),
        'pullRequestTestEnabled?': type('boolean').describe('If opened PRs should be tested'),
      }),
    ),
  getOrgOrgIdIntegrationsType: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/integrations/{type}',
      tags: ['Integrations'],
      summary: 'Get existing integration by type',
    })
    .input(type({ orgId: type('string'), type: type('string') })),
  postOrgOrgIdInvite: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/invite',
      tags: ['Organizations'],
      summary: 'Invite users',
    })
    .input(
      type({
        orgId: type('string'),
        'email?': type('string').describe('The email of the user.'),
        'isAdmin?': type('boolean').describe('(optional) Set the role as admin.'),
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
      type({
        orgId: type('string'),
        'sortBy?': type("'license' | 'dependencies' | 'projects' | 'severity'"),
        'order?': type("'asc' | 'desc'"),
        'filters?': type({
          'dependencies?': type('unknown').describe(
            'The list of dependency IDs to filter the results by',
          ),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          'licenses?': type('unknown').describe('The list of license IDs to filter the results by'),
          'projects?': type('unknown').describe('The list of project IDs to filter the results by'),
          'severity?': type('unknown[]').describe('The severities to filter the results by'),
        }),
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
      type({
        orgId: type('string'),
        'includeGroupAdmins?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        orgId: type('string'),
        userId: type('string'),
        'rolePublicId?': type('string').describe('The new role public ID to update the user to.'),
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
      type({
        orgId: type('string'),
        userId: type('string'),
        'role?': type('string').describe('The new role of the user, "admin" or "collaborator".'),
      }),
    ),
  deleteOrgOrgIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/members/{userId}',
      tags: ['Organizations'],
      summary: 'Remove a member from the organization',
    })
    .input(type({ orgId: type('string'), userId: type('string') })),
  getOrgOrgIdNotificationSettings: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/notification-settings',
      tags: ['Organizations'],
      summary: 'Get organization notification settings',
    })
    .input(type({ orgId: type('string') })),
  putOrgOrgIdNotificationSettings: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/notification-settings',
      tags: ['Organizations'],
      summary: 'Set notification settings',
    })
    .input(
      type({
        orgId: type('string'),
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
        'project-imported?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
        'test-limit?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
        'weekly-report?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
      }),
    ),
  getOrgOrgIdProjectProjectId: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}',
      tags: ['Projects'],
      summary: 'Retrieve a single project',
    })
    .input(type({ orgId: type('string'), projectId: type('string') })),
  putOrgOrgIdProjectProjectId: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/project/{projectId}',
      tags: ['Projects'],
      summary: 'Update a project',
    })
    .input(
      type({
        orgId: type('string'),
        projectId: type('string'),
        'branch?': type('string').describe('The branch that this project should be monitoring'),
        'owner?': type({
          'id?': type('string').describe('A user to assign as the project owner.'),
        }).describe(
          'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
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
    .input(type({ orgId: type('string'), projectId: type('string') })),
  postOrgOrgIdProjectProjectIdActivate: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/activate',
      tags: ['Projects'],
      summary: 'Activate',
      description:
        'Activating a project will:\n\n- Add a repository webhook for supported integrations.\n\n- Enable pull request tests for new vulnerabilities.\n\n- Open Fix pull request for newly disclosed vulnerabilities.\n\n- Enable recurring tests, sending email alerts about newly disclosed vulnerabilities.',
    })
    .input(type({ orgId: type('string'), projectId: type('string') })),
  postOrgOrgIdProjectProjectIdAggregatedIssues: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/aggregated-issues',
      tags: ['Projects'],
      summary: 'List all Aggregated issues',
    })
    .input(
      type({
        orgId: type('string'),
        projectId: type('string'),
        'filters?': type({
          'exploitMaturity?': type('unknown[]').describe(
            'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
          ),
          'priority?': type({
            'score?': type({ 'max?': 'number', 'min?': 'number' }).describe(
              'Include issues where the priority score is between min and max',
            ),
          }).describe('The priority to filter the issues by (Non-IaC projects only)'),
          'severities?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe(
            'The type of issues to filter the results by (Non-IaC projects only)',
          ),
        }),
        'includeDescription?': type('boolean').describe(
          "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        ),
        'includeIntroducedThrough?': type('boolean').describe(
          "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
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
      type({
        orgId: type('string'),
        projectId: type('string'),
        'criticality?': type('unknown[]'),
        'environment?': type('unknown[]'),
        'lifecycle?': type('unknown[]'),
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
    .input(type({ orgId: type('string'), projectId: type('string') })),
  getOrgOrgIdProjectProjectIdDepGraph: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/dep-graph',
      tags: ['Projects'],
      summary: 'Get Project dependency graph',
      successDescription:
        '* A reference implementation of the graph, as well as conversion functions to/from legacy tree format, can be found at: https://github.com/snyk/dep-graph.\n\n* The object might contain additional fields in the future, in a backward-compatible way (`schemaVersion` will change accordingly).',
    })
    .input(type({ orgId: type('string'), projectId: type('string') })),
  postOrgOrgIdProjectProjectIdHistory: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/history',
      tags: ['Projects'],
      summary: 'List all project snapshots',
    })
    .input(
      type({
        orgId: type('string'),
        projectId: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'filters?': type({
          'imageId?': type('string').describe(
            'For container projects, filter by the ID of the image',
          ),
        }),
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
      type({
        orgId: type('string'),
        projectId: type('string'),
        snapshotId: type('string'),
        'filters?': type({
          'exploitMaturity?': type('unknown[]').describe(
            'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
          ),
          'priority?': type({
            'score?': type({ 'max?': 'number', 'min?': 'number' }).describe(
              'Include issues where the priority score is between min and max',
            ),
          }).describe('The priority to filter the issues by (Non-IaC projects only)'),
          'severities?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe(
            'The type of issues to filter the results by (Non-IaC projects only)',
          ),
        }),
        'includeDescription?': type('boolean').describe(
          "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        ),
        'includeIntroducedThrough?': type('boolean').describe(
          "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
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
      type({
        orgId: type('string'),
        projectId: type('string'),
        snapshotId: type('string'),
        issueId: type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOrgOrgIdProjectProjectIdIgnoreIssueId: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
      tags: ['Projects'],
      summary: 'Retrieve ignore',
    })
    .input(type({ orgId: type('string'), projectId: type('string'), issueId: type('string') })),
  postOrgOrgIdProjectProjectIdIgnoreIssueId: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
      tags: ['Projects'],
      summary: 'Add ignore',
    })
    .input(
      type({
        orgId: type('string'),
        projectId: type('string'),
        issueId: type('string'),
        disregardIfFixable: type('boolean').describe(
          'Only ignore the issue if no upgrade or patch is available.',
        ),
        'expires?': type('string').describe(
          'The timestamp that the issue will no longer be ignored.',
        ),
        'ignorePath?': type('string').describe(
          'The path to ignore (default is `*` which represents all paths).',
        ),
        'reason?': type('string').describe('The reason that the issue was ignored.'),
        reasonType: type("'not-vulnerable' | 'wont-fix' | 'temporary-ignore'").describe(
          'The classification of the ignore.',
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
    .input(type({ orgId: type('string'), projectId: type('string'), issueId: type('string') })),
  deleteOrgOrgIdProjectProjectIdIgnoreIssueId: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
      tags: ['Projects'],
      summary: 'Delete ignores',
    })
    .input(type({ orgId: type('string'), projectId: type('string'), issueId: type('string') })),
  getOrgOrgIdProjectProjectIdIgnores: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/ignores',
      tags: ['Projects'],
      summary: 'List all ignores',
      description:
        'Temporary ignores include an `expires` attribute, while permanent ignores do not.',
    })
    .input(type({ orgId: type('string'), projectId: type('string') })),
  postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/issue/{issueId}/jira-issue',
      tags: ['Projects'],
      summary: 'Create jira issue',
    })
    .input(
      type({
        issueId: type('string'),
        orgId: type('string'),
        projectId: type('string'),
        'fields?': type({
          'issuetype?': type({}).describe(
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
          ),
          'project?': type({}).describe(
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
          ),
          'summary?': type('string').describe(
            'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
          ),
        }),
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
      type({
        orgId: type('string'),
        projectId: type('string'),
        issueId: type('string'),
        'snapshotId?': type('string'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getOrgOrgIdProjectProjectIdJiraIssues: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/project/{projectId}/jira-issues',
      tags: ['Projects'],
      summary: 'List all jira issues',
    })
    .input(type({ orgId: type('string'), projectId: type('string') })),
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
      type({
        orgId: type('string'),
        projectId: type('string'),
        'targetOrgId?': type('string').describe(
          'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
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
    .input(type({ orgId: type('string'), projectId: type('string') })),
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
      type({
        orgId: type('string'),
        projectId: type('string'),
        'autoDepUpgradeEnabled?': type('boolean').describe(
          'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
        ),
        'autoDepUpgradeIgnoredDependencies?': type('unknown[]').describe(
          'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
        ),
        'autoDepUpgradeLimit?': type('number').describe(
          'The limit on auto dependency upgrade PRs.',
        ),
        'autoDepUpgradeMinAge?': type('number').describe(
          'The age (in days) that an automatic dependency check is valid for',
        ),
        'autoRemediationPrs?': type({
          'backlogPrsEnabled?': type('boolean').describe(
            'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
          ),
          'freshPrsEnabled?': type('boolean').describe(
            'If true, allows automatic remediation of prioritized backlog issues',
          ),
          'usePatchRemediation?': type('boolean').describe(
            'If true, allows using patched remediation',
          ),
        }).describe('Defines automatic remediation policies'),
        'pullRequestAssignment?': type({
          'assignees?': type('unknown[]').describe(
            "an array of usernames that have contributed to the organization's project(s).",
          ),
          'enabled?': type('boolean').describe(
            "if the organization's project(s) will assign Snyk pull requests.",
          ),
          'type?': type("'auto' | 'manual'").describe(
            'a string representing the type of assignment your projects require.',
          ),
        }).describe('assign Snyk pull requests'),
        'pullRequestFailOnAnyVulns?': type('boolean').describe(
          'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
        ),
        'pullRequestFailOnlyForHighSeverity?': type('boolean').describe(
          'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
        ),
        'pullRequestTestEnabled?': type('boolean').describe(
          'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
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
    .input(type({ orgId: type('string'), projectId: type('string') })),
  postOrgOrgIdProjectProjectIdTags: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/project/{projectId}/tags',
      tags: ['Projects'],
      summary: 'Add a tag to a project',
      description: '​',
    })
    .input(
      type({
        orgId: type('string'),
        projectId: type('string'),
        'key?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 30 characters',
        ),
        'value?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 50 characters',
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
      type({
        orgId: type('string'),
        projectId: type('string'),
        'key?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 30 characters',
        ),
        'value?': type('string').describe(
          'Alphanumeric including - and _ with a limit of 50 characters',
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
      type({
        orgId: type('string'),
        'filters?': type({
          'attributes?': type({
            'criticality?': 'unknown[]',
            'environment?': 'unknown[]',
            'lifecycle?': 'unknown[]',
          }).describe(
            'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
          ),
          'isMonitored?': type('boolean').describe(
            'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
          ),
          'name?': type('string').describe(
            'If supplied, only projects that have a name that **starts with** this value will be returned',
          ),
          'origin?': type('string').describe(
            'If supplied, only projects that exactly match this origin will be returned',
          ),
          'tags?': type({
            'includes?': type('unknown[]').describe(
              'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
            ),
          }),
          'type?': type('string').describe(
            'If supplied, only projects that exactly match this type will be returned',
          ),
        }),
      }),
    ),
  getOrgOrgIdProvision: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/provision',
      tags: ['Organizations'],
      summary: 'List pending user provisions',
    })
    .input(type({ orgId: type('string') })),
  postOrgOrgIdProvision: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/provision',
      tags: ['Organizations'],
      summary: 'Provision a user to the organization',
    })
    .input(
      type({
        orgId: type('string'),
        email: type('string').describe('The email of the user.'),
        'role?': type('string').describe(
          'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
        ),
        'rolePublicId?': type('string').describe('ID of the role to grant this user.'),
      }),
    ),
  deleteOrgOrgIdProvision: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/provision',
      tags: ['Organizations'],
      summary: 'Delete pending user provision',
    })
    .input(type({ orgId: type('string') })),
  getOrgOrgIdSettings: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/settings',
      tags: ['Organizations'],
      summary: 'View organization settings',
    })
    .input(type({ orgId: type('string') })),
  putOrgOrgIdSettings: oc
    .route({
      method: 'PUT',
      path: '/org/{orgId}/settings',
      tags: ['Organizations'],
      summary: 'Update organization settings',
      description: 'Settings that are not provided will not be modified.',
    })
    .input(
      type({
        orgId: type('string'),
        'requestAccess?': type({
          enabled: type('boolean').describe(
            'Whether requesting access to the organization is enabled.',
          ),
        }).describe('Can only be updated if `API_KEY` has edit access to request access settings.'),
      }),
    ),
  getOrgOrgIdWebhooks: oc
    .route({
      method: 'GET',
      path: '/org/{orgId}/webhooks',
      tags: ['Webhooks'],
      summary: 'List webhooks',
    })
    .input(type({ orgId: type('string') })),
  postOrgOrgIdWebhooks: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/webhooks',
      tags: ['Webhooks'],
      summary: 'Create a webhook',
    })
    .input(
      type({
        orgId: type('string'),
        'secret?': type('string').describe(
          'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
        ),
        'url?': type('string').describe(
          'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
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
    .input(type({ orgId: type('string'), webhookId: type('string') })),
  deleteOrgOrgIdWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/org/{orgId}/webhooks/{webhookId}',
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
    })
    .input(type({ orgId: type('string'), webhookId: type('string') })),
  postOrgOrgIdWebhooksWebhookIdPing: oc
    .route({
      method: 'POST',
      path: '/org/{orgId}/webhooks/{webhookId}/ping',
      tags: ['Webhooks'],
      summary: 'Ping a webhook',
    })
    .input(type({ orgId: type('string'), webhookId: type('string') })),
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
      type({
        from: type('string'),
        to: type('string'),
        'groupBy?': type("'severity' | 'fixable' | 'project,[severity|fixable]'"),
        'filters?': type({
          'fixable?': type('boolean').describe(
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'isPatchable?': type('boolean').describe(
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          ),
          'isPinnable?': type('boolean').describe(
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          ),
          'isUpgradable?': type('boolean').describe(
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          ),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          ),
          'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
            'The priority score ranging between 0-1000',
          ),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter issues by, max projects allowed is 1000',
          ),
          'severity?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe('The type of issues to filter the results by'),
        }),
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
      type({
        'groupBy?': type("'severity' | 'fixable' | 'project,[severity|fixable]'"),
        'filters?': type({
          'fixable?': type('boolean').describe(
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'isPatchable?': type('boolean').describe(
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          ),
          'isPinnable?': type('boolean').describe(
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          ),
          'isUpgradable?': type('boolean').describe(
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          ),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          ),
          'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
            'The priority score ranging between 0-1000',
          ),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter issues by, max projects allowed is 1000',
          ),
          'severity?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe('The type of issues to filter the results by'),
        }),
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
      type({
        from: type('string'),
        to: type('string'),
        'filters?': type({
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter the results by, max projects allowed is 1000',
          ),
        }),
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
      type({
        'filters?': type({
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter the results by, max projects allowed is 1000',
          ),
        }),
      }),
    ),
  postReportingCountsTests: oc
    .route({
      method: 'POST',
      path: '/reporting/counts/tests',
      tags: ['Reporting API'],
      summary: 'Get test counts',
    })
    .input(
      type({
        from: type('string'),
        to: type('string'),
        'groupBy?': type("'isPrivate' | 'issuesPrevented'"),
        'filters?': type({
          'isPrivate?': type('boolean').describe(
            'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
          ),
          'issuesPrevented?': type('boolean').describe(
            'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter issues by, max projects allowed is 1000',
          ),
        }),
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
      type({
        from: type('string'),
        to: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortBy?': type(
          "'severity' | 'issueTitle' | 'projectName' | 'isFixed' | 'isPatched' | 'isIgnored' | 'introducedDate' | 'isUpgradable' | 'isPatchable' | 'priorityScore'",
        ),
        'order?': type('string'),
        'groupBy?': type("'issue'"),
        'filters?': type({
          'exploitMaturity?': type('unknown[]').describe(
            'The exploit maturity levels of issues to filter the results by',
          ),
          'fixable?': type('boolean').describe(
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          ),
          'identifier?': type('string').describe(
            'Search term to filter issue name by, or an exact CVE or CWE',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'isFixed?': type('boolean').describe(
            'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
          ),
          'isPatchable?': type('boolean').describe(
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          ),
          'isPinnable?': type('boolean').describe(
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          ),
          'isUpgradable?': type('boolean').describe(
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          ),
          'issues?': type('unknown').describe('The list of issue IDs to filter issues by'),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          ),
          'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
            'The priority score ranging between 0-1000',
          ),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter issues by, max projects allowed is 1000',
          ),
          'severity?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe('The type of issues to filter the results by'),
        }),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortBy?': type(
          "'severity' | 'issueTitle' | 'projectName' | 'isFixed' | 'isPatched' | 'isIgnored' | 'introducedDate' | 'isUpgradable' | 'isPatchable' | 'priorityScore'",
        ),
        'order?': type('string'),
        'groupBy?': type("'issue'"),
        'filters?': type({
          'exploitMaturity?': type('unknown[]').describe(
            'The exploit maturity levels of issues to filter the results by',
          ),
          'fixable?': type('boolean').describe(
            'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
          ),
          'identifier?': type('string').describe(
            'Search term to filter issue name by, or an exact CVE or CWE',
          ),
          'ignored?': type('boolean').describe(
            'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
          ),
          'isFixed?': type('boolean').describe(
            'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
          ),
          'isPatchable?': type('boolean').describe(
            'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
          ),
          'isPinnable?': type('boolean').describe(
            'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
          ),
          'isUpgradable?': type('boolean').describe(
            'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
          ),
          'issues?': type('unknown').describe('The list of issue IDs to filter issues by'),
          'languages?': type('unknown[]').describe(
            'The type of languages to filter the results by',
          ),
          orgs: type('unknown').describe('The list of org IDs to filter the results by'),
          'patched?': type('boolean').describe(
            'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
          ),
          'priorityScore?': type({ 'max?': 'number', 'min?': 'number' }).describe(
            'The priority score ranging between 0-1000',
          ),
          'projects?': type('unknown').describe(
            'The list of project IDs to filter issues by, max projects allowed is 1000',
          ),
          'severity?': type('unknown[]').describe(
            'The severity levels of issues to filter the results by',
          ),
          'types?': type('unknown[]').describe('The type of issues to filter the results by'),
        }),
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
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          additional: type('unknown[]').describe(
            'a lockfile encoded according the the "encoding" field.',
          ),
          target: type({ 'contents?': 'string' }).describe(
            'the `composer.json` file, encoded according the the "encoding" field.',
          ),
        }).describe('The manifest files:'),
      }),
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
      type({
        'org?': type('string'),
        depGraph: type({
          graph: type({
            nodes: type('unknown[]').describe('Array of node objects.'),
            rootNodeId: type('string').describe('Root node id.'),
          }).describe(
            'Graph object references each pkg and how they depend on each other through the deps property.',
          ),
          pkgManager: type({
            name: type('string').describe('Package manager name.'),
            'repositories?': type('unknown[]').describe(
              'A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager.',
            ),
          }).describe('Package manager information.'),
          pkgs: type('unknown[]').describe('Array of package dependencies.'),
          schemaVersion: type('string').describe('Snyk DepGraph library schema version.'),
        }).describe(
          'A [DepGraph data object](https://github.com/snyk/dep-graph#depgraphdata) defining all packages and their relationships.',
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
      type({
        'org?': type('string'),
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          additional: type('unknown[]').describe(
            'a lockfile encoded according the the "encoding" field.',
          ),
          target: type({ 'contents?': 'string' }).describe(
            'the `Gopkg.toml` file, encoded according the the "encoding" field.',
          ),
        }).describe('The manifest files:'),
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
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          target: type({ 'contents?': 'string' }).describe(
            'the `vendor.json` file, encoded according the the "encoding" field.',
          ),
        }).describe('The manifest files:'),
      }),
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
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          target: type({
            contents: type('string').describe(
              'The contents of the file, encoded according to the `encoding` field.',
            ),
          }).describe('the manifest file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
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
      type({
        group: type('string'),
        name: type('string'),
        version: type('string'),
        'org?': type('string'),
        'repository?': type('string'),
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
      type({
        'org?': type('string'),
        'repository?': type('string'),
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          'additional?': type('unknown[]').describe(
            'additional manifest files (if needed), encoded according the the "encoding" field.',
          ),
          target: type({
            contents: type('string').describe(
              'The contents of the file, encoded according to the `encoding` field.',
            ),
          }).describe('the main/root manifest file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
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
      type({
        groupId: type('string'),
        artifactId: type('string'),
        version: type('string'),
        'org?': type('string'),
        'repository?': type('string'),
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
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          'additional?': type('unknown[]').describe(
            'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
          ),
          target: type({
            contents: type('string').describe('the contents of `package.json` as a string.'),
          }).describe('the `package.json` file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
    ),
  getTestNpmPackageNameVersion: oc
    .route({
      method: 'GET',
      path: '/test/npm/{packageName}/{version}',
      tags: ['Test'],
      summary: 'Test for issues in a public package by name and version',
      description: 'You can test `npm` packages for issues according to their name and version.',
    })
    .input(type({ packageName: type('string'), version: type('string'), 'org?': type('string') })),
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
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          target: type({
            contents: type('string').describe(
              'the contents of `requirements.txt` as a string, encoded according to `encoding` above.',
            ),
          }).describe('the `requirements.txt` file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
    ),
  getTestPipPackageNameVersion: oc
    .route({
      method: 'GET',
      path: '/test/pip/{packageName}/{version}',
      tags: ['Test'],
      summary: 'Test for issues in a public package by name and version',
      description: 'You can test `pip` packages for issues according to their name and version.',
    })
    .input(type({ packageName: type('string'), version: type('string'), 'org?': type('string') })),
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
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          target: type({
            contents: type('string').describe('the contents of `Gemfile.lock` as a string.'),
          }).describe('the `Gemfile.lock` file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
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
    .input(type({ gemName: type('string'), version: type('string'), 'org?': type('string') })),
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
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          target: type({
            contents: type('string').describe(
              'The contents of the file, encoded according to the `encoding` field.',
            ),
          }).describe('the manifest file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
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
      type({
        groupId: type('string'),
        artifactId: type('string'),
        version: type('string'),
        'org?': type('string'),
        'repository?': type('string'),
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
      type({
        'encoding?': type("'plain' | 'base64'").describe(
          'the encoding for the manifest files sent.',
        ),
        files: type({
          'additional?': type('unknown[]').describe(
            'a lockfile can be sent (if needed), encoded according the the "encoding" field.',
          ),
          target: type({
            contents: type('string').describe('the contents of `package.json` as a string.'),
          }).describe('the `package.json` file, encoded according the the "encoding" field.'),
        }).describe('The manifest files:'),
      }),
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
    .input(type({ orgId: type('string') })),
  putUserMeNotificationSettingsOrgOrgId: oc
    .route({
      method: 'PUT',
      path: '/user/me/notification-settings/org/{orgId}',
      tags: ['Users'],
      summary: 'Modify organization notification settings',
    })
    .input(
      type({
        orgId: type('string'),
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
        'project-imported?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
        'test-limit?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
        'weekly-report?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
        }),
      }),
    ),
  getUserMeNotificationSettingsOrgOrgIdProjectProjectId: oc
    .route({
      method: 'GET',
      path: '/user/me/notification-settings/org/{orgId}/project/{projectId}',
      tags: ['Users'],
      summary: 'Get project notification settings',
    })
    .input(type({ orgId: type('string'), projectId: type('string') })),
  putUserMeNotificationSettingsOrgOrgIdProjectProjectId: oc
    .route({
      method: 'PUT',
      path: '/user/me/notification-settings/org/{orgId}/project/{projectId}',
      tags: ['Users'],
      summary: 'Modify project notification settings',
    })
    .input(
      type({
        orgId: type('string'),
        projectId: type('string'),
        'new-issues-remediations?': type({
          enabled: type('boolean').describe('Whether notifications should be sent'),
          issueSeverity: type("'all' | 'high'").describe(
            'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
          issueType: type("'all' | 'vuln' | 'license' | 'none'").describe(
            'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
          ),
        }),
      }),
    ),
  getUserUserId: oc
    .route({ method: 'GET', path: '/user/{userId}', tags: ['Users'], summary: 'Get User Details' })
    .input(type({ userId: type('string') })),
}
