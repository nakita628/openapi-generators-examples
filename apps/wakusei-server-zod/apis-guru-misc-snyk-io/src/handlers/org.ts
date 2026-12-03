import { os } from '@orpc/server'
import * as z from 'zod'

export const postOrg = os
  .route({
    method: 'POST',
    path: '/org',
    tags: ['Organizations'],
    summary: 'Create a new organization',
    successStatus: 201,
  })
  .input(
    z
      .object({
        groupId: z
          .string()
          .meta({ description: 'The group ID. The `API_KEY` must have access to this group.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the new organization' }),
        sourceOrgId: z
          .string()
          .meta({
            description:
              'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
          })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            groupId: '4a18d42f-0706-4ad0-b127-24078731fbed',
            name: 'new-org',
            sourceOrgId: '6b4a3261-b68f-43a0-9218-1f082e77f879',
          },
        ],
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
  .input(z.object({ orgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdAudit = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/audit',
    tags: ['Audit logs'],
    summary: 'Get organization level audit logs',
  })
  .input(
    z.object({
      orgId: z.string(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      sortOrder: z.string().exactOptional(),
      filters: z
        .object({
          email: z
            .string()
            .meta({
              description:
                "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
            })
            .exactOptional(),
          event: z
            .enum([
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
            ])
            .meta({
              description:
                'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
            })
            .exactOptional(),
          excludeEvent: z
            .enum([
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
            ])
            .meta({
              description:
                'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
            })
            .exactOptional(),
          projectId: z
            .string()
            .meta({ description: 'Will return only logs for this specific project.' })
            .exactOptional(),
          userId: z
            .string()
            .meta({
              description:
                "User public ID. Will fetch only audit logs originated from this user's actions.",
            })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      orgId: z.string(),
      sortBy: z
        .enum(['projects', 'dependency', 'severity', 'dependenciesWithIssues'])
        .default('dependency')
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
      perPage: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(20)
        .exactOptional(),
      filters: z
        .object({
          depStatus: z
            .string()
            .meta({
              description:
                'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
            })
            .exactOptional(),
          dependencies: z
            .any()
            .meta({
              description:
                'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
            })
            .exactOptional(),
          languages: z
            .array(z.any())
            .meta({ description: 'The type of languages to filter the results by' })
            .exactOptional(),
          licenses: z
            .any()
            .meta({ description: 'The list of license IDs to filter the results by' })
            .exactOptional(),
          projects: z
            .any()
            .meta({ description: 'The list of project IDs to filter the results by' })
            .exactOptional(),
          severity: z
            .array(z.any())
            .meta({ description: 'The severities to filter the results by' })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({ orgId: z.string(), entitlementKey: z.enum(['licenses', 'reports', 'fullVulnDB']) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdEntitlements = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/entitlements',
    tags: ['Entitlements'],
    summary: 'List all entitlements',
  })
  .input(z.object({ orgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrations = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations',
    tags: ['Integrations'],
    summary: 'List',
  })
  .input(z.object({ orgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdIntegrations = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/integrations',
    tags: ['Integrations'],
    summary: 'Add new integration',
    description: 'Add new integration for given organization.',
  })
  .input(z.object({ orgId: z.string() }))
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
  .input(z.object({ orgId: z.string(), integrationId: z.string() }))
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
  .input(z.object({ orgId: z.string(), integrationId: z.string() }))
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
  .input(z.object({ orgId: z.string(), integrationId: z.string() }))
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
  .input(z.object({ orgId: z.string(), integrationId: z.string() }))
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
    z.object({
      orgId: z.string(),
      integrationId: z.string(),
      destinationOrgPublicId: z
        .string()
        .meta({
          description:
            'The organization public ID. The `API_KEY` must have access to this organization.',
        }),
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
  .input(z.object({ orgId: z.string(), integrationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrationsIntegrationIdImportJobId = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations/{integrationId}/import/{jobId}',
    tags: ['Import Projects'],
    summary: 'Get import job details',
  })
  .input(z.object({ orgId: z.string(), integrationId: z.string(), jobId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdIntegrationsIntegrationIdSettings = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/integrations/{integrationId}/settings',
    tags: ['Integrations'],
    summary: 'Retrieve',
  })
  .input(z.object({ orgId: z.string(), integrationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdIntegrationsIntegrationIdSettings = os
  .route({
    method: 'PUT',
    path: '/org/{orgId}/integrations/{integrationId}/settings',
    tags: ['Integrations'],
    summary: 'Update',
  })
  .input(
    z.object({
      orgId: z.string(),
      integrationId: z.string(),
      autoDepUpgradeEnabled: z
        .boolean()
        .meta({ description: 'Defines if the functionality is enabled' })
        .exactOptional(),
      autoDepUpgradeIgnoredDependencies: z
        .array(z.any())
        .meta({ description: 'A list of strings defining what dependencies should be ignored' })
        .exactOptional(),
      autoDepUpgradeLimit: z
        .number()
        .meta({
          description:
            'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
        })
        .exactOptional(),
      autoDepUpgradeMinAge: z
        .number()
        .meta({ description: 'The age (in days) that an automatic dependency check is valid for' })
        .exactOptional(),
      autoRemediationPrs: z
        .object({
          backlogPrsEnabled: z
            .boolean()
            .meta({
              description: 'If true, allows automatic remediation of prioritized backlog issues',
            })
            .exactOptional(),
          freshPrsEnabled: z
            .boolean()
            .meta({
              description:
                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
            })
            .exactOptional(),
          usePatchRemediation: z
            .boolean()
            .meta({ description: 'If true, allows using patched remediation' })
            .exactOptional(),
        })
        .meta({ description: 'Defines automatic remediation policies' })
        .exactOptional(),
      dockerfileSCMEnabled: z
        .boolean()
        .meta({
          description:
            'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
        })
        .exactOptional(),
      manualRemediationPrs: z
        .object({
          usePatchRemediation: z
            .boolean()
            .meta({ description: 'If true, allows using patched remediation' })
            .exactOptional(),
        })
        .meta({ description: 'Defines manual remediation policies' })
        .exactOptional(),
      pullRequestAssignment: z
        .object({
          assignees: z
            .array(z.any())
            .meta({
              description:
                "an array of usernames that have contributed to the organization's project(s).",
            })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({
              description: "if the organization's project(s) will assign Snyk pull requests.",
            })
            .exactOptional(),
          type: z
            .enum(['auto', 'manual'])
            .meta({
              description: 'a string representing the type of assignment your projects require.',
            })
            .exactOptional(),
        })
        .meta({ description: 'assign Snyk pull requests' })
        .exactOptional(),
      pullRequestFailOnAnyVulns: z
        .boolean()
        .meta({
          description:
            'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
        })
        .exactOptional(),
      pullRequestFailOnlyForHighSeverity: z
        .boolean()
        .meta({
          description:
            'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
        })
        .exactOptional(),
      pullRequestTestEnabled: z
        .boolean()
        .meta({ description: 'If opened PRs should be tested' })
        .exactOptional(),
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
  .input(z.object({ orgId: z.string(), type: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdInvite = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/invite',
    tags: ['Organizations'],
    summary: 'Invite users',
  })
  .input(
    z.object({
      orgId: z.string(),
      email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
      isAdmin: z
        .boolean()
        .meta({ description: '(optional) Set the role as admin.' })
        .exactOptional(),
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
    z.object({
      orgId: z.string(),
      sortBy: z
        .enum(['license', 'dependencies', 'projects', 'severity'])
        .default('license')
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      filters: z
        .object({
          dependencies: z
            .any()
            .meta({ description: 'The list of dependency IDs to filter the results by' })
            .exactOptional(),
          languages: z
            .array(z.any())
            .meta({ description: 'The type of languages to filter the results by' })
            .exactOptional(),
          licenses: z
            .any()
            .meta({ description: 'The list of license IDs to filter the results by' })
            .exactOptional(),
          projects: z
            .any()
            .meta({ description: 'The list of project IDs to filter the results by' })
            .exactOptional(),
          severity: z
            .array(z.any())
            .meta({ description: 'The severities to filter the results by' })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      orgId: z.string(),
      includeGroupAdmins: z.stringbool().default(false).exactOptional(),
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
    z.object({
      orgId: z.string(),
      userId: z.string(),
      rolePublicId: z
        .string()
        .meta({ description: 'The new role public ID to update the user to.' })
        .exactOptional(),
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
    z.object({
      orgId: z.string(),
      userId: z.string(),
      role: z
        .string()
        .meta({ description: 'The new role of the user, "admin" or "collaborator".' })
        .exactOptional(),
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
  .input(z.object({ orgId: z.string(), userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdNotificationSettings = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/notification-settings',
    tags: ['Organizations'],
    summary: 'Get organization notification settings',
  })
  .input(z.object({ orgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdNotificationSettings = os
  .route({
    method: 'PUT',
    path: '/org/{orgId}/notification-settings',
    tags: ['Organizations'],
    summary: 'Set notification settings',
  })
  .input(
    z.object({
      orgId: z.string(),
      'new-issues-remediations': z
        .object({
          enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
          issueSeverity: z
            .enum(['all', 'high'])
            .meta({
              description:
                'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
            }),
          issueType: z
            .enum(['all', 'vuln', 'license', 'none'])
            .meta({
              description:
                'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
            }),
        })
        .exactOptional(),
      'project-imported': z
        .object({
          enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
        })
        .exactOptional(),
      'test-limit': z
        .object({
          enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
        })
        .exactOptional(),
      'weekly-report': z
        .object({
          enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
        })
        .exactOptional(),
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
  .input(z.object({ orgId: z.string(), projectId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgOrgIdProjectProjectId = os
  .route({
    method: 'PUT',
    path: '/org/{orgId}/project/{projectId}',
    tags: ['Projects'],
    summary: 'Update a project',
  })
  .input(
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      branch: z
        .string()
        .meta({ description: 'The branch that this project should be monitoring' })
        .exactOptional(),
      owner: z
        .object({
          id: z
            .string()
            .meta({ description: 'A user to assign as the project owner.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
        })
        .exactOptional(),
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
  .input(z.object({ orgId: z.string(), projectId: z.string() }))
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
  .input(z.object({ orgId: z.string(), projectId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdAggregatedIssues = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/project/{projectId}/aggregated-issues',
    tags: ['Projects'],
    summary: 'List all Aggregated issues',
  })
  .input(
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      filters: z
        .object({
          exploitMaturity: z
            .array(z.any())
            .meta({
              description:
                'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
            })
            .exactOptional(),
          ignored: z
            .boolean()
            .meta({
              description:
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            })
            .exactOptional(),
          patched: z
            .boolean()
            .meta({
              description:
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
            })
            .exactOptional(),
          priority: z
            .object({
              score: z
                .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                .meta({
                  description: 'Include issues where the priority score is between min and max',
                })
                .exactOptional(),
            })
            .meta({ description: 'The priority to filter the issues by (Non-IaC projects only)' })
            .exactOptional(),
          severities: z
            .array(z.any())
            .meta({ description: 'The severity levels of issues to filter the results by' })
            .exactOptional(),
          types: z
            .array(z.any())
            .meta({
              description: 'The type of issues to filter the results by (Non-IaC projects only)',
            })
            .exactOptional(),
        })
        .exactOptional(),
      includeDescription: z
        .boolean()
        .meta({
          description:
            "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        })
        .exactOptional(),
      includeIntroducedThrough: z
        .boolean()
        .meta({
          description:
            "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
        })
        .exactOptional(),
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
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      criticality: z.array(z.any()).exactOptional(),
      environment: z.array(z.any()).exactOptional(),
      lifecycle: z.array(z.any()).exactOptional(),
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
  .input(z.object({ orgId: z.string(), projectId: z.string() }))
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
  .input(z.object({ orgId: z.string(), projectId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdHistory = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/project/{projectId}/history',
    tags: ['Projects'],
    summary: 'List all project snapshots',
  })
  .input(
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      perPage: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      filters: z
        .object({
          imageId: z
            .string()
            .meta({ description: 'For container projects, filter by the ID of the image' })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      snapshotId: z.string(),
      filters: z
        .object({
          exploitMaturity: z
            .array(z.any())
            .meta({
              description:
                'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
            })
            .exactOptional(),
          ignored: z
            .boolean()
            .meta({
              description:
                'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
            })
            .exactOptional(),
          patched: z
            .boolean()
            .meta({
              description:
                'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
            })
            .exactOptional(),
          priority: z
            .object({
              score: z
                .object({ max: z.number().exactOptional(), min: z.number().exactOptional() })
                .meta({
                  description: 'Include issues where the priority score is between min and max',
                })
                .exactOptional(),
            })
            .meta({ description: 'The priority to filter the issues by (Non-IaC projects only)' })
            .exactOptional(),
          severities: z
            .array(z.any())
            .meta({ description: 'The severity levels of issues to filter the results by' })
            .exactOptional(),
          types: z
            .array(z.any())
            .meta({
              description: 'The type of issues to filter the results by (Non-IaC projects only)',
            })
            .exactOptional(),
        })
        .exactOptional(),
      includeDescription: z
        .boolean()
        .meta({
          description:
            "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
        })
        .exactOptional(),
      includeIntroducedThrough: z
        .boolean()
        .meta({
          description:
            "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
        })
        .exactOptional(),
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
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      snapshotId: z.string(),
      issueId: z.string(),
      perPage: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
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
  .input(z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdIgnoreIssueId = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
    tags: ['Projects'],
    summary: 'Add ignore',
  })
  .input(
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      issueId: z.string(),
      disregardIfFixable: z
        .boolean()
        .meta({ description: 'Only ignore the issue if no upgrade or patch is available.' }),
      expires: z
        .string()
        .meta({ description: 'The timestamp that the issue will no longer be ignored.' })
        .exactOptional(),
      ignorePath: z
        .string()
        .meta({ description: 'The path to ignore (default is `*` which represents all paths).' })
        .exactOptional(),
      reason: z
        .string()
        .meta({ description: 'The reason that the issue was ignored.' })
        .exactOptional(),
      reasonType: z
        .enum(['not-vulnerable', 'wont-fix', 'temporary-ignore'])
        .meta({ description: 'The classification of the ignore.' }),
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
  .input(z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdProjectProjectIdIgnoreIssueId = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/project/{projectId}/ignore/{issueId}',
    tags: ['Projects'],
    summary: 'Delete ignores',
  })
  .input(z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }))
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
  .input(z.object({ orgId: z.string(), projectId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/project/{projectId}/issue/{issueId}/jira-issue',
    tags: ['Projects'],
    summary: 'Create jira issue',
  })
  .input(
    z.object({
      issueId: z.string(),
      orgId: z.string(),
      projectId: z.string(),
      fields: z
        .object({
          issuetype: z
            .object({})
            .meta({
              description:
                'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            })
            .exactOptional(),
          project: z
            .object({})
            .meta({
              description:
                'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            })
            .exactOptional(),
          summary: z
            .string()
            .meta({
              description:
                'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
            })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      issueId: z.string(),
      snapshotId: z.string().default('latest').exactOptional(),
      perPage: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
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
  .input(z.object({ orgId: z.string(), projectId: z.string() }))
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
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      targetOrgId: z
        .string()
        .meta({
          description:
            'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
        })
        .exactOptional(),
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
  .input(z.object({ orgId: z.string(), projectId: z.string() }))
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
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      autoDepUpgradeEnabled: z
        .boolean()
        .meta({
          description: 'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
        })
        .exactOptional(),
      autoDepUpgradeIgnoredDependencies: z
        .array(z.any())
        .meta({
          description:
            'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
        })
        .exactOptional(),
      autoDepUpgradeLimit: z
        .number()
        .meta({ description: 'The limit on auto dependency upgrade PRs.' })
        .exactOptional(),
      autoDepUpgradeMinAge: z
        .number()
        .meta({ description: 'The age (in days) that an automatic dependency check is valid for' })
        .exactOptional(),
      autoRemediationPrs: z
        .object({
          backlogPrsEnabled: z
            .boolean()
            .meta({
              description:
                'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
            })
            .exactOptional(),
          freshPrsEnabled: z
            .boolean()
            .meta({
              description: 'If true, allows automatic remediation of prioritized backlog issues',
            })
            .exactOptional(),
          usePatchRemediation: z
            .boolean()
            .meta({ description: 'If true, allows using patched remediation' })
            .exactOptional(),
        })
        .meta({ description: 'Defines automatic remediation policies' })
        .exactOptional(),
      pullRequestAssignment: z
        .object({
          assignees: z
            .array(z.any())
            .meta({
              description:
                "an array of usernames that have contributed to the organization's project(s).",
            })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({
              description: "if the organization's project(s) will assign Snyk pull requests.",
            })
            .exactOptional(),
          type: z
            .enum(['auto', 'manual'])
            .meta({
              description: 'a string representing the type of assignment your projects require.',
            })
            .exactOptional(),
        })
        .meta({ description: 'assign Snyk pull requests' })
        .exactOptional(),
      pullRequestFailOnAnyVulns: z
        .boolean()
        .meta({
          description:
            'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
        })
        .exactOptional(),
      pullRequestFailOnlyForHighSeverity: z
        .boolean()
        .meta({
          description:
            'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
        })
        .exactOptional(),
      pullRequestTestEnabled: z
        .boolean()
        .meta({ description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq' })
        .exactOptional(),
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
  .input(z.object({ orgId: z.string(), projectId: z.string() }))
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
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      key: z
        .string()
        .meta({ description: 'Alphanumeric including - and _ with a limit of 30 characters' })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'Alphanumeric including - and _ with a limit of 50 characters' })
        .exactOptional(),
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
    z.object({
      orgId: z.string(),
      projectId: z.string(),
      key: z
        .string()
        .meta({ description: 'Alphanumeric including - and _ with a limit of 30 characters' })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'Alphanumeric including - and _ with a limit of 50 characters' })
        .exactOptional(),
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
    z.object({
      orgId: z.string(),
      filters: z
        .object({
          attributes: z
            .object({
              criticality: z.array(z.any()).exactOptional(),
              environment: z.array(z.any()).exactOptional(),
              lifecycle: z.array(z.any()).exactOptional(),
            })
            .meta({
              description:
                'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
            })
            .exactOptional(),
          isMonitored: z
            .boolean()
            .meta({
              description:
                'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'If supplied, only projects that have a name that **starts with** this value will be returned',
            })
            .exactOptional(),
          origin: z
            .string()
            .meta({
              description:
                'If supplied, only projects that exactly match this origin will be returned',
            })
            .exactOptional(),
          tags: z
            .object({
              includes: z
                .array(z.any())
                .meta({
                  description:
                    'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'If supplied, only projects that exactly match this type will be returned',
            })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ orgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdProvision = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/provision',
    tags: ['Organizations'],
    summary: 'Provision a user to the organization',
  })
  .input(
    z.object({
      orgId: z.string(),
      email: z.string().meta({ description: 'The email of the user.' }),
      role: z
        .string()
        .meta({
          description:
            'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
        })
        .exactOptional(),
      rolePublicId: z
        .string()
        .meta({ description: 'ID of the role to grant this user.' })
        .exactOptional(),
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
  .input(z.object({ orgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgOrgIdSettings = os
  .route({
    method: 'GET',
    path: '/org/{orgId}/settings',
    tags: ['Organizations'],
    summary: 'View organization settings',
  })
  .input(z.object({ orgId: z.string() }))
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
    z.object({
      orgId: z.string(),
      requestAccess: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether requesting access to the organization is enabled.' }),
        })
        .meta({
          description:
            'Can only be updated if `API_KEY` has edit access to request access settings.',
        })
        .exactOptional(),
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
  .input(z.object({ orgId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdWebhooks = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/webhooks',
    tags: ['Webhooks'],
    summary: 'Create a webhook',
  })
  .input(
    z.object({
      orgId: z.string(),
      secret: z
        .string()
        .meta({
          description:
            'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
        })
        .exactOptional(),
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
  .input(z.object({ orgId: z.string(), webhookId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgOrgIdWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/org/{orgId}/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Delete a webhook',
  })
  .input(z.object({ orgId: z.string(), webhookId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgOrgIdWebhooksWebhookIdPing = os
  .route({
    method: 'POST',
    path: '/org/{orgId}/webhooks/{webhookId}/ping',
    tags: ['Webhooks'],
    summary: 'Ping a webhook',
  })
  .input(z.object({ orgId: z.string(), webhookId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
