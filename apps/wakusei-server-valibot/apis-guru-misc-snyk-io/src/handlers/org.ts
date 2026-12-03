import { os } from '@orpc/server'
import * as v from 'valibot'

export const postOrg = os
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
  .input(v.object({ orgId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdAudit = os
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
    v.object({
      orgId: v.string(),
      entitlementKey: v.picklist(['licenses', 'reports', 'fullVulnDB']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdEntitlements = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/entitlements',
    tags: ['Entitlements'],
    summary: 'List all entitlements',
  })
  .input(v.object({ orgId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrations = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations',
    tags: ['Integrations'],
    summary: 'List',
  })
  .input(v.object({ orgId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdIntegrations = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/integrations',
    tags: ['Integrations'],
    summary: 'Add new integration',
    description: 'Add new integration for given organization.',
  })
  .input(v.object({ orgId: v.string() }))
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
  .input(v.object({ orgId: v.string(), integrationId: v.string() }))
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
  .input(v.object({ orgId: v.string(), integrationId: v.string() }))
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
  .input(v.object({ orgId: v.string(), integrationId: v.string() }))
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
  .input(v.object({ orgId: v.string(), integrationId: v.string() }))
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
  .input(v.object({ orgId: v.string(), integrationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrationsIntegrationIdImportJobId = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations/{integrationId}/import/{jobId}',
    tags: ['Import Projects'],
    summary: 'Get import job details',
  })
  .input(v.object({ orgId: v.string(), integrationId: v.string(), jobId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrationsIntegrationIdSettings = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations/{integrationId}/settings',
    tags: ['Integrations'],
    summary: 'Retrieve',
  })
  .input(v.object({ orgId: v.string(), integrationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdIntegrationsIntegrationIdSettings = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrationsType = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations/{type}',
    tags: ['Integrations'],
    summary: 'Get existing integration by type',
  })
  .input(v.object({ orgId: v.string(), type: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdInvite = os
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
      isAdmin: v.optional(v.pipe(v.boolean(), v.description('(optional) Set the role as admin.'))),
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
    v.object({
      orgId: v.string(),
      userId: v.string(),
      rolePublicId: v.optional(
        v.pipe(v.string(), v.description('The new role public ID to update the user to.')),
      ),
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
    v.object({
      orgId: v.string(),
      userId: v.string(),
      role: v.optional(
        v.pipe(v.string(), v.description('The new role of the user, "admin" or "collaborator".')),
      ),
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
  .input(v.object({ orgId: v.string(), userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdNotificationSettings = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/notification-settings',
    tags: ['Organizations'],
    summary: 'Get organization notification settings',
  })
  .input(v.object({ orgId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdNotificationSettings = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectId = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/project/{projectId}',
    tags: ['Projects'],
    summary: 'Retrieve a single project',
  })
  .input(v.object({ orgId: v.string(), projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdProjectProjectId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdProjectProjectId = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/project/{projectId}',
    tags: ['Projects'],
    summary: 'Delete a project',
  })
  .input(v.object({ orgId: v.string(), projectId: v.string() }))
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
  .input(v.object({ orgId: v.string(), projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdAggregatedIssues = os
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
                    v.description('Include issues where the priority score is between min and max'),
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
              v.description('The type of issues to filter the results by (Non-IaC projects only)'),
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
    v.object({
      orgId: v.string(),
      projectId: v.string(),
      criticality: v.optional(v.array(v.any())),
      environment: v.optional(v.array(v.any())),
      lifecycle: v.optional(v.array(v.any())),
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
  .input(v.object({ orgId: v.string(), projectId: v.string() }))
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
  .input(v.object({ orgId: v.string(), projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdHistory = os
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
                    v.description('Include issues where the priority score is between min and max'),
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
              v.description('The type of issues to filter the results by (Non-IaC projects only)'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectIdIgnoreIssueId = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
    tags: ['Projects'],
    summary: 'Retrieve ignore',
  })
  .input(v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdIgnoreIssueId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdProjectProjectIdIgnoreIssueId = os
  .route({
    method: 'PUT',
    path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
    tags: ['Projects'],
    summary: 'Replace ignores',
  })
  .input(v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdProjectProjectIdIgnoreIssueId = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
    tags: ['Projects'],
    summary: 'Delete ignores',
  })
  .input(v.object({ orgId: v.string(), projectId: v.string(), issueId: v.string() }))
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
  .input(v.object({ orgId: v.string(), projectId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProjectProjectIdJiraIssues = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/project/{projectId}/jira-issues',
    tags: ['Projects'],
    summary: 'List all jira issues',
  })
  .input(v.object({ orgId: v.string(), projectId: v.string() }))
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
  .input(v.object({ orgId: v.string(), projectId: v.string() }))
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
    v.object({
      orgId: v.string(),
      projectId: v.string(),
      autoDepUpgradeEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If set to `true`, Snyk will raise dependency upgrade PRs automatically.'),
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
  .input(v.object({ orgId: v.string(), projectId: v.string() }))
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdProvision = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/provision',
    tags: ['Organizations'],
    summary: 'List pending user provisions',
  })
  .input(v.object({ orgId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProvision = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdProvision = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/provision',
    tags: ['Organizations'],
    summary: 'Delete pending user provision',
  })
  .input(v.object({ orgId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdSettings = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/settings',
    tags: ['Organizations'],
    summary: 'View organization settings',
  })
  .input(v.object({ orgId: v.string() }))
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdWebhooks = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/webhooks',
    tags: ['Webhooks'],
    summary: 'List webhooks',
  })
  .input(v.object({ orgId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdWebhooks = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Retrieve a webhook',
  })
  .input(v.object({ orgId: v.string(), webhookId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Delete a webhook',
  })
  .input(v.object({ orgId: v.string(), webhookId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdWebhooksWebhookIdPing = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/webhooks/{webhookId}/ping',
    tags: ['Webhooks'],
    summary: 'Ping a webhook',
  })
  .input(v.object({ orgId: v.string(), webhookId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
