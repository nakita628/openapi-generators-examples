import { os } from '@orpc/server'
import { type } from 'arktype'

export const postOrg = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgId = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}',
    tags: ['Organizations'],
    summary: 'Remove organization',
    successStatus: 204,
  })
  .input(type({ orgId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdAudit = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdDependencies = os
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
        'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
        'licenses?': type('unknown').describe('The list of license IDs to filter the results by'),
        'projects?': type('unknown').describe('The list of project IDs to filter the results by'),
        'severity?': type('unknown[]').describe('The severities to filter the results by'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdEntitlementEntitlementKey = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/entitlement/{entitlementKey}',
    tags: ['Entitlements'],
    summary: "Get an organization's entitlement value",
  })
  .input(
    type({ orgId: type('string'), entitlementKey: type("'licenses' | 'reports' | 'fullVulnDB'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdEntitlements = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/entitlements',
    tags: ['Entitlements'],
    summary: 'List all entitlements',
  })
  .input(type({ orgId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrations = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations',
    tags: ['Integrations'],
    summary: 'List',
  })
  .input(type({ orgId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdIntegrations = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/integrations',
    tags: ['Integrations'],
    summary: 'Add new integration',
    description: 'Add new integration for given organization.',
  })
  .input(type({ orgId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdIntegrationsIntegrationId = os
  .route({
    method: 'PUT',
    path: '/org/{orgId}/integrations/{integrationId}',
    tags: ['Integrations'],
    summary: 'Update existing integration',
    description:
      "+ Update integration's credentials for given organization. Integration must be **not brokered**\n\n+ Enable or disable brokered integration for given organization. *Credentials required for disabling brokered integration*\n\nExamples in right section:\n\n1. Set up a broker for an existing integration\n\n2. Update credentials for an existing non-brokered integration\n\n3. Disable broker for an existing integration",
  })
  .input(type({ orgId: type('string'), integrationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdIntegrationsIntegrationIdAuthentication = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/integrations/{integrationId}/authentication',
    tags: ['Integrations'],
    summary: 'Delete credentials',
    description:
      'Removes any credentials set for this integration. If this is a brokered connection the operation will have no effect.',
  })
  .input(type({ orgId: type('string'), integrationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionToken = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/integrations/{integrationId}/authentication/provision-token',
    tags: ['Integrations'],
    summary: 'Provision new broker token',
    description:
      'Issue a new and unique provisional broker token for the brokered integration.\n\nUsed for zero down-time token rotation with the Snyk Broker. Once provisioned, the token can be used to initialize a new broker client before using the switch API to update the token in use by the integration.\n\nThe new provisional token will fail to be created if the integration, or any other integration in the same group, already has one provisioned.',
  })
  .input(type({ orgId: type('string'), integrationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchToken = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/integrations/{integrationId}/authentication/switch-token',
    tags: ['Integrations'],
    summary: 'Switch between broker tokens',
    description:
      'Switch the existing broker token with the provisioned token for this integration and any other in the same group.\nOnly perform this action when you have a Broker client running with the provisioned token.\nThis action will fail if there is no token provisioned for this integration or any integration in the same group.',
  })
  .input(type({ orgId: type('string'), integrationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdIntegrationsIntegrationIdClone = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdIntegrationsIntegrationIdImport = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/integrations/{integrationId}/import',
    tags: ['Import Projects'],
    summary: 'Import targets',
    successStatus: 201,
  })
  .input(type({ orgId: type('string'), integrationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrationsIntegrationIdImportJobId = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations/{integrationId}/import/{jobId}',
    tags: ['Import Projects'],
    summary: 'Get import job details',
  })
  .input(type({ orgId: type('string'), integrationId: type('string'), jobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrationsIntegrationIdSettings = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations/{integrationId}/settings',
    tags: ['Integrations'],
    summary: 'Retrieve',
  })
  .input(type({ orgId: type('string'), integrationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdIntegrationsIntegrationIdSettings = os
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
      'autoDepUpgradeEnabled?': type('boolean').describe('Defines if the functionality is enabled'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrationsType = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations/{type}',
    tags: ['Integrations'],
    summary: 'Get existing integration by type',
  })
  .input(type({ orgId: type('string'), type: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdInvite = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdLicenses = os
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
        'languages?': type('unknown[]').describe('The type of languages to filter the results by'),
        'licenses?': type('unknown').describe('The list of license IDs to filter the results by'),
        'projects?': type('unknown').describe('The list of project IDs to filter the results by'),
        'severity?': type('unknown[]').describe('The severities to filter the results by'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdMembers = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/members',
    tags: ['Organizations'],
    summary: 'List Members',
  })
  .input(
    type({
      orgId: type('string'),
      'includeGroupAdmins?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdMembersUpdateUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdMembersUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/members/{userId}',
    tags: ['Organizations'],
    summary: 'Remove a member from the organization',
  })
  .input(type({ orgId: type('string'), userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdNotificationSettings = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/notification-settings',
    tags: ['Organizations'],
    summary: 'Get organization notification settings',
  })
  .input(type({ orgId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdNotificationSettings = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectId = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/project/{projectId}',
    tags: ['Projects'],
    summary: 'Retrieve a single project',
  })
  .input(type({ orgId: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdProjectProjectId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdProjectProjectId = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/project/{projectId}',
    tags: ['Projects'],
    summary: 'Delete a project',
  })
  .input(type({ orgId: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdActivate = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/project/{projectId}/activate',
    tags: ['Projects'],
    summary: 'Activate',
    description:
      'Activating a project will:\n\n- Add a repository webhook for supported integrations.\n\n- Enable pull request tests for new vulnerabilities.\n\n- Open Fix pull request for newly disclosed vulnerabilities.\n\n- Enable recurring tests, sending email alerts about newly disclosed vulnerabilities.',
  })
  .input(type({ orgId: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdAggregatedIssues = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdAttributes = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdDeactivate = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/project/{projectId}/deactivate',
    tags: ['Projects'],
    summary: 'Deactivate',
    description:
      'Deactivating a project will:\n\n- Disable pull request tests for new vulnerabilities.\n\n- Disable Fix pull request from being opened for newly disclosed vulnerabilities.\n\n- Disable recurring tests - email alerts about newly disclosed vulnerabilities will be turned off.\n\n- If the repository has no other active projects, then remove any webhooks related to the project.',
  })
  .input(type({ orgId: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectIdDepGraph = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/project/{projectId}/dep-graph',
    tags: ['Projects'],
    summary: 'Get Project dependency graph',
    successDescription:
      '* A reference implementation of the graph, as well as conversion functions to/from legacy tree format, can be found at: https://github.com/snyk/dep-graph.\n\n* The object might contain additional fields in the future, in a backward-compatible way (`schemaVersion` will change accordingly).',
  })
  .input(type({ orgId: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdHistory = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssues = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPaths = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectIdIgnoreIssueId = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
    tags: ['Projects'],
    summary: 'Retrieve ignore',
  })
  .input(type({ orgId: type('string'), projectId: type('string'), issueId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdIgnoreIssueId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdProjectProjectIdIgnoreIssueId = os
  .route({
    method: 'PUT',
    path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
    tags: ['Projects'],
    summary: 'Replace ignores',
  })
  .input(type({ orgId: type('string'), projectId: type('string'), issueId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdProjectProjectIdIgnoreIssueId = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
    tags: ['Projects'],
    summary: 'Delete ignores',
  })
  .input(type({ orgId: type('string'), projectId: type('string'), issueId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectIdIgnores = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/project/{projectId}/ignores',
    tags: ['Projects'],
    summary: 'List all ignores',
    description:
      'Temporary ignores include an `expires` attribute, while permanent ignores do not.',
  })
  .input(type({ orgId: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectIdIssueIssueIdPaths = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectIdJiraIssues = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/project/{projectId}/jira-issues',
    tags: ['Projects'],
    summary: 'List all jira issues',
  })
  .input(type({ orgId: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdProjectProjectIdMove = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectIdSettings = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/project/{projectId}/settings',
    tags: ['Projects'],
    summary: 'List project settings',
    successDescription:
      'The response will contain only attributes that can be updated (see `ATTRIBUTES` section in `Update project settings`) and that have been previously set.',
  })
  .input(type({ orgId: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdProjectProjectIdSettings = os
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
      'autoDepUpgradeLimit?': type('number').describe('The limit on auto dependency upgrade PRs.'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdProjectProjectIdSettings = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/project/{projectId}/settings',
    tags: ['Projects'],
    summary: 'Delete project settings',
    description:
      'Deleting project settings will set the project to inherit default settings from its integration.',
    successStatus: 204,
  })
  .input(type({ orgId: type('string'), projectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdTags = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdTagsRemove = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjects = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProvision = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/provision',
    tags: ['Organizations'],
    summary: 'List pending user provisions',
  })
  .input(type({ orgId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProvision = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdProvision = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/provision',
    tags: ['Organizations'],
    summary: 'Delete pending user provision',
  })
  .input(type({ orgId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdSettings = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/settings',
    tags: ['Organizations'],
    summary: 'View organization settings',
  })
  .input(type({ orgId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdSettings = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdWebhooks = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/webhooks',
    tags: ['Webhooks'],
    summary: 'List webhooks',
  })
  .input(type({ orgId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdWebhooks = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Retrieve a webhook',
  })
  .input(type({ orgId: type('string'), webhookId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Delete a webhook',
  })
  .input(type({ orgId: type('string'), webhookId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdWebhooksWebhookIdPing = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/webhooks/{webhookId}/ping',
    tags: ['Webhooks'],
    summary: 'Ping a webhook',
  })
  .input(type({ orgId: type('string'), webhookId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
