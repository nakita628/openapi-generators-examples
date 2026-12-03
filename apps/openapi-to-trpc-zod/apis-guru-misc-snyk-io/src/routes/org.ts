import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IgnorePathSchema, IssueIdSchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  postOrg: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgId: t.procedure.input(z.object({ orgId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgOrgIdAudit: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        page: z.number().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdDependencies: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        sortBy: z
          .enum(['projects', 'dependency', 'severity', 'dependenciesWithIssues'])
          .default('dependency')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        page: z.number().default(1).exactOptional(),
        perPage: z.number().default(20).exactOptional(),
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
    .output(
      z.object({
        results: z
          .array(
            z.object({
              copyright: z
                .array(z.any())
                .meta({ description: 'The copyright notices for the package' })
                .exactOptional(),
              dependenciesWithIssues: z
                .array(z.any())
                .meta({
                  description:
                    'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
                })
                .exactOptional(),
              deprecatedVersions: z
                .array(z.any())
                .meta({
                  description: 'The numbers for those versions that are marked as deprecated',
                })
                .exactOptional(),
              firstPublishedDate: z
                .string()
                .meta({
                  description: 'The timestamp for when the specified package was first published.',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'The identifier of the package' }),
              isDeprecated: z
                .boolean()
                .meta({
                  description:
                    'True if the latest version of the package is marked as deprecated; False otherwise.',
                })
                .exactOptional(),
              issuesCritical: z
                .number()
                .meta({ description: 'The number of critical severity issues in this dependency' })
                .exactOptional(),
              issuesHigh: z
                .number()
                .meta({ description: 'The number of high severity issues in this dependency' })
                .exactOptional(),
              issuesLow: z
                .number()
                .meta({ description: 'The number of low severity issues in this dependency' })
                .exactOptional(),
              issuesMedium: z
                .number()
                .meta({ description: 'The number of medium severity issues in this dependency' })
                .exactOptional(),
              latestVersion: z
                .string()
                .meta({ description: 'The latest version available for the specified package' })
                .exactOptional(),
              latestVersionPublishedDate: z
                .string()
                .meta({
                  description:
                    'The timestamp for when the latest version of the specified package was published.',
                })
                .exactOptional(),
              licenses: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'The identifier of the license' }),
                    license: z.string().meta({ description: 'The type of the license' }),
                    title: z.string().meta({ description: 'The title of the license' }),
                  }),
                )
                .meta({ description: 'The licenses of the dependency' }),
              name: z.string().meta({ description: 'The name of the package' }),
              projects: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'The identifier of the project' }),
                    name: z.string().meta({ description: 'The name of the project' }),
                  }),
                )
                .meta({ description: 'The projects which depend on the dependency' }),
              type: z.string().meta({ description: 'The package type of the dependency' }),
              version: z.string().meta({ description: 'The version of the package' }),
            }),
          )
          .meta({ description: 'A list of issues' }),
        total: z.number().meta({ description: 'The number of results returned' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdEntitlementEntitlementKey: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        entitlementKey: z.enum(['licenses', 'reports', 'fullVulnDB']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdEntitlements: t.procedure.input(z.object({ orgId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrgOrgIdIntegrations: t.procedure
    .input(z.object({ orgId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrations: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        body: z.union([
          z
            .object({
              credentials: z
                .xor([
                  z.object({
                    AcrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `name.azurecr.io`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    ArtifactoryCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `name.jfrog.io`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    AzureReposCredentials: z
                      .object({ url: z.string(), username: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    BitbucketCloudCredentials: z
                      .object({ password: z.string(), username: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    BitbucketServerCredentials: z
                      .object({ password: z.string(), url: z.string(), username: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    DigitalOceanCrCredentials: z
                      .object({ token: z.string().meta({ description: 'Personal Access Token' }) })
                      .exactOptional(),
                  }),
                  z.object({
                    DockerHubCredentials: z
                      .object({
                        password: z.string().meta({ description: 'Access Token' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    EcrCredentials: z
                      .object({
                        region: z.string().meta({ description: 'e.g.: `eu-west-3`' }),
                        roleArn: z
                          .string()
                          .meta({
                            description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                          }),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GcrCredentials: z
                      .object({
                        password: z.string().meta({ description: 'JSON key file' }),
                        registryBase: z
                          .string()
                          .meta({
                            description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                          }),
                      })
                      .exactOptional(),
                  }),
                  z.object({ GitHubCredentials: z.object({ token: z.string() }).exactOptional() }),
                  z.object({
                    GitHubCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `ghcr.io`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GitHubEnterpriseCredentials: z
                      .object({ token: z.string(), url: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    GitLabCredentials: z
                      .object({
                        token: z.string(),
                        url: z
                          .string()
                          .meta({ description: 'for self-hosted GitLab only' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GitLabCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `your.gitlab.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GoogleArtifactCrCredentials: z
                      .object({
                        password: z.string().meta({ description: 'JSON key file' }),
                        registryBase: z
                          .string()
                          .meta({
                            description:
                              'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                          }),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    HarborCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `your.harbor.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    NexusCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `your.nexus.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    QuayCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z
                          .string()
                          .meta({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                ])
                .meta({ description: 'credentials for given integration' }),
              type: z
                .enum([
                  'acr',
                  'artifactory-cr',
                  'azure-repos',
                  'bitbucket-cloud',
                  'bitbucket-server',
                  'digitalocean-cr',
                  'docker-hub',
                  'ecr',
                  'gcr',
                  'github',
                  'github-cr',
                  'github-enterprise',
                  'gitlab',
                  'gitlab-cr',
                  'google-artifact-cr',
                  'harbor-cr',
                  'nexus-cr',
                  'quay-cr',
                ])
                .meta({ description: 'integration type' }),
            })
            .meta({ examples: [{ credentials: { token: 'GITHUB_TOKEN' }, type: 'github' }] }),
          z
            .object({
              broker: z
                .object({ enabled: z.boolean().exactOptional() })
                .meta({ description: 'brokered integration settings' }),
              type: z
                .enum([
                  'acr',
                  'artifactory-cr',
                  'azure-repos',
                  'bitbucket-cloud',
                  'bitbucket-server',
                  'digitalocean-cr',
                  'docker-hub',
                  'ecr',
                  'gcr',
                  'github',
                  'github-cr',
                  'github-enterprise',
                  'gitlab',
                  'gitlab-cr',
                  'google-artifact-cr',
                  'harbor-cr',
                  'nexus-cr',
                  'quay-cr',
                ])
                .meta({ description: 'integration type' }),
            })
            .meta({ examples: [{ broker: { enabled: true }, type: 'bitbucket-server' }] }),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdIntegrationsIntegrationId: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        integrationId: z.string(),
        body: z.union([
          z
            .object({
              broker: z
                .object({ enabled: z.boolean().exactOptional() })
                .meta({ description: 'brokered integration settings' }),
              type: z
                .enum([
                  'acr',
                  'artifactory-cr',
                  'azure-repos',
                  'bitbucket-cloud',
                  'bitbucket-server',
                  'digitalocean-cr',
                  'docker-hub',
                  'ecr',
                  'gcr',
                  'github',
                  'github-cr',
                  'github-enterprise',
                  'gitlab',
                  'gitlab-cr',
                  'google-artifact-cr',
                  'harbor-cr',
                  'nexus-cr',
                  'quay-cr',
                ])
                .meta({ description: 'integration type' }),
            })
            .meta({ examples: [{ broker: { enabled: true }, type: 'github' }] }),
          z
            .object({
              credentials: z
                .xor([
                  z.object({
                    AcrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `name.azurecr.io`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    ArtifactoryCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `name.jfrog.io`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    AzureReposCredentials: z
                      .object({ url: z.string(), username: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    BitbucketCloudCredentials: z
                      .object({ password: z.string(), username: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    BitbucketServerCredentials: z
                      .object({ password: z.string(), url: z.string(), username: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    DigitalOceanCrCredentials: z
                      .object({ token: z.string().meta({ description: 'Personal Access Token' }) })
                      .exactOptional(),
                  }),
                  z.object({
                    DockerHubCredentials: z
                      .object({
                        password: z.string().meta({ description: 'Access Token' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    EcrCredentials: z
                      .object({
                        region: z.string().meta({ description: 'e.g.: `eu-west-3`' }),
                        roleArn: z
                          .string()
                          .meta({
                            description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                          }),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GcrCredentials: z
                      .object({
                        password: z.string().meta({ description: 'JSON key file' }),
                        registryBase: z
                          .string()
                          .meta({
                            description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                          }),
                      })
                      .exactOptional(),
                  }),
                  z.object({ GitHubCredentials: z.object({ token: z.string() }).exactOptional() }),
                  z.object({
                    GitHubCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `ghcr.io`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GitHubEnterpriseCredentials: z
                      .object({ token: z.string(), url: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    GitLabCredentials: z
                      .object({
                        token: z.string(),
                        url: z
                          .string()
                          .meta({ description: 'for self-hosted GitLab only' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GitLabCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `your.gitlab.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GoogleArtifactCrCredentials: z
                      .object({
                        password: z.string().meta({ description: 'JSON key file' }),
                        registryBase: z
                          .string()
                          .meta({
                            description:
                              'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                          }),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    HarborCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `your.harbor.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    NexusCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `your.nexus.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    QuayCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z
                          .string()
                          .meta({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                ])
                .meta({ description: 'credentials for given integration' }),
              type: z
                .enum([
                  'acr',
                  'artifactory-cr',
                  'azure-repos',
                  'bitbucket-cloud',
                  'bitbucket-server',
                  'digitalocean-cr',
                  'docker-hub',
                  'ecr',
                  'gcr',
                  'github',
                  'github-cr',
                  'github-enterprise',
                  'gitlab',
                  'gitlab-cr',
                  'google-artifact-cr',
                  'harbor-cr',
                  'nexus-cr',
                  'quay-cr',
                ])
                .meta({ description: 'integration type' }),
            })
            .meta({ examples: [{ credentials: { token: 'GITLAB_TOKEN' }, type: 'gitlab' }] }),
          z
            .object({
              broker: z
                .object({ enabled: z.boolean().exactOptional() })
                .meta({ description: 'brokered integration settings' }),
              credentials: z
                .xor([
                  z.object({
                    AcrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `name.azurecr.io`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    ArtifactoryCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `name.jfrog.io`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    AzureReposCredentials: z
                      .object({ url: z.string(), username: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    BitbucketCloudCredentials: z
                      .object({ password: z.string(), username: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    BitbucketServerCredentials: z
                      .object({ password: z.string(), url: z.string(), username: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    DigitalOceanCrCredentials: z
                      .object({ token: z.string().meta({ description: 'Personal Access Token' }) })
                      .exactOptional(),
                  }),
                  z.object({
                    DockerHubCredentials: z
                      .object({
                        password: z.string().meta({ description: 'Access Token' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    EcrCredentials: z
                      .object({
                        region: z.string().meta({ description: 'e.g.: `eu-west-3`' }),
                        roleArn: z
                          .string()
                          .meta({
                            description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                          }),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GcrCredentials: z
                      .object({
                        password: z.string().meta({ description: 'JSON key file' }),
                        registryBase: z
                          .string()
                          .meta({
                            description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                          }),
                      })
                      .exactOptional(),
                  }),
                  z.object({ GitHubCredentials: z.object({ token: z.string() }).exactOptional() }),
                  z.object({
                    GitHubCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `ghcr.io`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GitHubEnterpriseCredentials: z
                      .object({ token: z.string(), url: z.string() })
                      .exactOptional(),
                  }),
                  z.object({
                    GitLabCredentials: z
                      .object({
                        token: z.string(),
                        url: z
                          .string()
                          .meta({ description: 'for self-hosted GitLab only' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GitLabCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `your.gitlab.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    GoogleArtifactCrCredentials: z
                      .object({
                        password: z.string().meta({ description: 'JSON key file' }),
                        registryBase: z
                          .string()
                          .meta({
                            description:
                              'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                          }),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    HarborCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `your.harbor.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    NexusCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z.string().meta({ description: 'e.g.: `your.nexus.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    QuayCrCredentials: z
                      .object({
                        password: z.string(),
                        registryBase: z
                          .string()
                          .meta({ description: 'e.g.: `quay.io`, `your.quay.host`' }),
                        username: z.string(),
                      })
                      .exactOptional(),
                  }),
                ])
                .meta({ description: 'credentials for given integration' }),
              type: z
                .enum([
                  'acr',
                  'artifactory-cr',
                  'azure-repos',
                  'bitbucket-cloud',
                  'bitbucket-server',
                  'digitalocean-cr',
                  'docker-hub',
                  'ecr',
                  'gcr',
                  'github',
                  'github-cr',
                  'github-enterprise',
                  'gitlab',
                  'gitlab-cr',
                  'google-artifact-cr',
                  'harbor-cr',
                  'nexus-cr',
                  'quay-cr',
                ])
                .meta({ description: 'integration type' }),
            })
            .meta({
              examples: [
                {
                  broker: { enabled: false },
                  credentials: { token: 'GITHUB_TOKEN' },
                  type: 'github',
                },
              ],
            }),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdIntegrationsIntegrationIdAuthentication: t.procedure
    .input(z.object({ orgId: z.string(), integrationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionToken: t.procedure
    .input(z.object({ orgId: z.string(), integrationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchToken: t.procedure
    .input(z.object({ orgId: z.string(), integrationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdClone: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdImport: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        integrationId: z.string(),
        body: z.union([
          z
            .object({
              exclusionGlobs: z
                .string()
                .meta({
                  description:
                    'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                })
                .exactOptional(),
              files: z
                .array(z.any())
                .meta({ description: 'an array of file objects' })
                .exactOptional(),
              target: z
                .object({
                  branch: z
                    .string()
                    .meta({
                      description:
                        'default branch of the repo (Please contact support if you want to import a non default repo branch)',
                    }),
                  name: z.string().meta({ description: 'name of the repo' }),
                  owner: z
                    .string()
                    .meta({
                      description:
                        'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
                    }),
                })
                .exactOptional(),
            })
            .meta({
              examples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { branch: 'main', name: 'goof', owner: 'org-security' },
                },
              ],
            }),
          z
            .object({
              exclusionGlobs: z
                .string()
                .meta({
                  description:
                    'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                })
                .exactOptional(),
              files: z
                .array(z.any())
                .meta({ description: 'an array of file objects' })
                .exactOptional(),
              target: z
                .object({
                  branch: z.string().meta({ description: 'repo branch' }),
                  id: z.number().meta({ description: 'id of the repo' }),
                })
                .exactOptional(),
            })
            .meta({
              examples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { branch: 'develop', id: 11 },
                },
              ],
            }),
          z
            .object({
              exclusionGlobs: z
                .string()
                .meta({
                  description:
                    'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                })
                .exactOptional(),
              files: z
                .array(z.any())
                .meta({ description: 'an array of file objects' })
                .exactOptional(),
              target: z
                .object({
                  branch: z.string().meta({ description: 'target branch name' }).exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'custom name for the project' })
                    .exactOptional(),
                  projectKey: z.string().meta({ description: 'project key' }),
                  repoSlug: z.string().meta({ description: 'slug of the repo' }),
                })
                .exactOptional(),
            })
            .meta({
              examples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { projectKey: 'SNYK_REPOS', repoSlug: 'test' },
                },
              ],
            }),
          z
            .object({
              files: z
                .array(z.any())
                .meta({ description: 'an array of file objects' })
                .exactOptional(),
              target: z
                .object({
                  appId: z.string().meta({ description: 'ID of the app' }),
                  slugId: z.string().meta({ description: 'ID of the slug' }),
                })
                .exactOptional(),
            })
            .meta({ examples: [{ files: [{ path: '' }], target: { appId: '', slugId: '' } }] }),
          z
            .object({
              files: z
                .array(z.any())
                .meta({ description: 'an array of file objects' })
                .exactOptional(),
              target: z
                .object({ functionId: z.string().meta({ description: 'ID of the app' }) })
                .exactOptional(),
            })
            .meta({ examples: [{ files: [{ path: '' }], target: { functionId: '' } }] }),
          z
            .object({
              files: z
                .array(z.any())
                .meta({ description: 'an array of file objects' })
                .exactOptional(),
              target: z
                .object({ appId: z.string().meta({ description: 'ID of the app' }) })
                .exactOptional(),
            })
            .meta({ examples: [{ files: [{ path: '' }], target: { appId: '' } }] }),
          z
            .object({
              target: z
                .object({
                  name: z
                    .string()
                    .meta({
                      description: 'image name including tag prefixed by organization name',
                    }),
                })
                .exactOptional(),
            })
            .meta({ examples: [{ target: { name: 'organization/repository:tag' } }] }),
          z
            .object({
              target: z
                .object({ name: z.string().meta({ description: 'image name including tag' }) })
                .exactOptional(),
            })
            .meta({ examples: [{ target: { name: 'repository:tag' } }] }),
          z
            .object({
              target: z
                .object({
                  name: z
                    .string()
                    .meta({
                      description:
                        'image name including tag prefixed by project id or project name',
                    }),
                })
                .exactOptional(),
            })
            .meta({ examples: [{ target: { name: 'project/repository:tag' } }] }),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsIntegrationIdImportJobId: t.procedure
    .input(z.object({ orgId: z.string(), integrationId: z.string(), jobId: z.string() }))
    .output(
      z.object({
        created: z
          .string()
          .meta({
            description:
              'the time when an import job was created represented as a [UTC (ISO-8601)](https://tools.ietf.org/html/rfc3339) string',
          })
          .exactOptional(),
        id: z.string().meta({ description: "A uuid representing the job's id" }).exactOptional(),
        logs: z
          .array(z.any())
          .meta({ description: 'all organizations imported by the job' })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'a string representing the status of a job.\n\nOne of: pending, failed, aborted or complete.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsIntegrationIdSettings: t.procedure
    .input(z.object({ orgId: z.string(), integrationId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdIntegrationsIntegrationIdSettings: t.procedure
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
          .meta({
            description: 'The age (in days) that an automatic dependency check is valid for',
          })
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
    .output(
      z.object({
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
          .meta({
            description: 'The age (in days) that an automatic dependency check is valid for',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsType: t.procedure
    .input(z.object({ orgId: z.string(), type: z.string() }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ description: 'Alphanumeric UUID including - with a limit of 36 characters' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdInvite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdLicenses: t.procedure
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
    .output(
      z.object({
        results: z
          .array(
            z.object({
              dependencies: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'The identifier of the package' }),
                    name: z.string().meta({ description: 'The name of the package' }),
                    packageManager: z
                      .string()
                      .meta({ description: 'The package manager of the dependency' }),
                    version: z.string().meta({ description: 'The version of the package' }),
                  }),
                )
                .meta({
                  description:
                    'The dependencies of projects in the organization which have the license',
                }),
              id: z.string().meta({ description: 'The identifier of the license' }),
              instructions: z
                .string()
                .meta({ description: 'Custom instructions assigned to this license' })
                .exactOptional(),
              projects: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'The identifier of the project' }),
                    name: z.string().meta({ description: 'The name of the project' }),
                  }),
                )
                .meta({ description: 'The projects which contain the license' }),
              severity: z
                .enum(['none', 'high', 'medium', 'low'])
                .meta({ description: 'The severity assigned to this license' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'A list of licenses' }),
        total: z.number().meta({ description: 'The number of results returned' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdMembers: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        includeGroupAdmins: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdMembersUpdateUserId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdMembersUserId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdMembersUserId: t.procedure
    .input(z.object({ orgId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdNotificationSettings: t.procedure
    .input(z.object({ orgId: z.string() }))
    .output(
      z.object({
        'new-issues-remediations': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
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
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'test-limit': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'weekly-report': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdNotificationSettings: t.procedure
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
    .output(
      z.object({
        'new-issues-remediations': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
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
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'test-limit': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'weekly-report': z
          .object({
            enabled: z.boolean().meta({ description: 'Whether notifications should be sent' }),
            inherited: z
              .boolean()
              .meta({
                description:
                  'Whether the setting was found on the requested context directly or inherited from a parent',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectId: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string() }))
    .output(
      z.object({
        attributes: z
          .object({
            criticality: z.array(z.any()).exactOptional(),
            environment: z.array(z.any()).exactOptional(),
            lifecycle: z.array(z.any()).exactOptional(),
          })
          .meta({ description: 'Applied project attributes' })
          .exactOptional(),
        branch: z
          .string()
          .nullable()
          .meta({ description: 'The monitored branch (if available)' })
          .exactOptional(),
        browseUrl: z.string().meta({ description: 'URL with project overview' }).exactOptional(),
        created: z
          .string()
          .meta({ description: 'The date that the project was created on' })
          .exactOptional(),
        hostname: z
          .string()
          .nullable()
          .meta({ description: 'The hostname for a CLI project, null if not set' })
          .exactOptional(),
        id: z.string().meta({ description: 'The project identifier' }).exactOptional(),
        imageBaseImage: z
          .string()
          .meta({ description: 'For docker projects shows the base image' })
          .exactOptional(),
        imageCluster: z
          .string()
          .meta({ description: 'For Kubernetes projects shows the origin cluster name' })
          .exactOptional(),
        imageId: z
          .string()
          .meta({ description: 'For docker projects shows the ID of the image' })
          .exactOptional(),
        imagePlatform: z
          .string()
          .meta({ description: 'For docker projects shows the platform of the image' })
          .exactOptional(),
        imageTag: z
          .string()
          .meta({ description: 'For docker projects shows the tag of the image' })
          .exactOptional(),
        importingUser: z
          .object({
            email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
            id: z.string().meta({ description: 'The ID of the user.' }).exactOptional(),
            name: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
            username: z.string().meta({ description: 'The username of the user.' }).exactOptional(),
          })
          .meta({ description: 'The user who imported the project' })
          .exactOptional(),
        isMonitored: z
          .boolean()
          .meta({
            description: 'Describes if a project is currently monitored or it is de-activated',
          })
          .exactOptional(),
        issueCountsBySeverity: z
          .object({
            critical: z
              .number()
              .meta({ description: 'Number of critical severity vulnerabilities' })
              .exactOptional(),
            high: z
              .number()
              .meta({ description: 'Number of high severity vulnerabilities' })
              .exactOptional(),
            low: z
              .number()
              .meta({ description: 'Number of low severity vulnerabilities' })
              .exactOptional(),
            medium: z
              .number()
              .meta({ description: 'Number of medium severity vulnerabilities' })
              .exactOptional(),
          })
          .meta({
            description:
              'Number of known vulnerabilities in the project, not including ignored issues',
          })
          .exactOptional(),
        lastTestedDate: z
          .string()
          .meta({
            description: 'The date on which the most recent test was conducted for this project',
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        origin: z
          .string()
          .meta({ description: 'The origin the project was added from' })
          .exactOptional(),
        owner: z
          .object({})
          .nullable()
          .meta({
            description:
              'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
          })
          .exactOptional(),
        readOnly: z
          .boolean()
          .meta({ description: 'Whether the project is read-only' })
          .exactOptional(),
        remediation: z
          .object({
            patch: z
              .object({})
              .meta({
                description:
                  'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
              })
              .exactOptional(),
            pin: z
              .object({})
              .meta({
                description:
                  'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
              })
              .exactOptional(),
            upgrade: z
              .object({})
              .meta({
                description:
                  'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
              })
              .exactOptional(),
          })
          .meta({ description: 'Remediation data (if available)' })
          .exactOptional(),
        remoteRepoUrl: z
          .string()
          .meta({
            description:
              'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
          })
          .exactOptional(),
        tags: z.array(z.any()).meta({ description: 'List of applied tags' }).exactOptional(),
        targetReference: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
          })
          .exactOptional(),
        testFrequency: z
          .string()
          .meta({
            description:
              "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
          })
          .exactOptional(),
        totalDependencies: z
          .number()
          .meta({ description: 'Number of dependencies of the project' })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The package manager of the project' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectId: t.procedure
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
    .output(
      z.object({
        attributes: z
          .object({
            criticality: z.array(z.any()).exactOptional(),
            environment: z.array(z.any()).exactOptional(),
            lifecycle: z.array(z.any()).exactOptional(),
          })
          .meta({ description: 'Applied project attributes' })
          .exactOptional(),
        branch: z
          .string()
          .nullable()
          .meta({ description: 'The monitored branch (if available)' })
          .exactOptional(),
        browseUrl: z.string().meta({ description: 'URL with project overview' }).exactOptional(),
        created: z
          .string()
          .meta({ description: 'The date that the project was created on' })
          .exactOptional(),
        hostname: z
          .string()
          .nullable()
          .meta({ description: 'The hostname for a CLI project, null if not set' })
          .exactOptional(),
        id: z.string().meta({ description: 'The project identifier' }).exactOptional(),
        imageBaseImage: z
          .string()
          .meta({ description: 'For docker projects shows the base image' })
          .exactOptional(),
        imageCluster: z
          .string()
          .meta({ description: 'For Kubernetes projects shows the origin cluster name' })
          .exactOptional(),
        imageId: z
          .string()
          .meta({ description: 'For docker projects shows the ID of the image' })
          .exactOptional(),
        imagePlatform: z
          .string()
          .meta({ description: 'For docker projects shows the platform of the image' })
          .exactOptional(),
        imageTag: z
          .string()
          .meta({ description: 'For docker projects shows the tag of the image' })
          .exactOptional(),
        importingUser: z
          .object({
            email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
            id: z.string().meta({ description: 'The ID of the user.' }).exactOptional(),
            name: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
            username: z.string().meta({ description: 'The username of the user.' }).exactOptional(),
          })
          .meta({ description: 'The user who imported the project' })
          .exactOptional(),
        isMonitored: z
          .boolean()
          .meta({
            description: 'Describes if a project is currently monitored or it is de-activated',
          })
          .exactOptional(),
        issueCountsBySeverity: z
          .object({
            critical: z
              .number()
              .meta({ description: 'Number of critical severity vulnerabilities' })
              .exactOptional(),
            high: z
              .number()
              .meta({ description: 'Number of high severity vulnerabilities' })
              .exactOptional(),
            low: z
              .number()
              .meta({ description: 'Number of low severity vulnerabilities' })
              .exactOptional(),
            medium: z
              .number()
              .meta({ description: 'Number of medium severity vulnerabilities' })
              .exactOptional(),
          })
          .meta({
            description:
              'Number of known vulnerabilities in the project, not including ignored issues',
          })
          .exactOptional(),
        lastTestedDate: z
          .string()
          .meta({
            description: 'The date on which the most recent test was conducted for this project',
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        origin: z
          .string()
          .meta({ description: 'The origin the project was added from' })
          .exactOptional(),
        owner: z
          .object({})
          .nullable()
          .meta({
            description:
              'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
          })
          .exactOptional(),
        readOnly: z
          .boolean()
          .meta({ description: 'Whether the project is read-only' })
          .exactOptional(),
        remediation: z
          .object({
            patch: z
              .object({})
              .meta({
                description:
                  'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
              })
              .exactOptional(),
            pin: z
              .object({})
              .meta({
                description:
                  'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
              })
              .exactOptional(),
            upgrade: z
              .object({})
              .meta({
                description:
                  'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
              })
              .exactOptional(),
          })
          .meta({ description: 'Remediation data (if available)' })
          .exactOptional(),
        remoteRepoUrl: z
          .string()
          .meta({
            description:
              'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
          })
          .exactOptional(),
        tags: z.array(z.any()).meta({ description: 'List of applied tags' }).exactOptional(),
        targetReference: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
          })
          .exactOptional(),
        testFrequency: z
          .string()
          .meta({
            description:
              "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
          })
          .exactOptional(),
        totalDependencies: z
          .number()
          .meta({ description: 'Number of dependencies of the project' })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The package manager of the project' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectId: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdActivate: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdAggregatedIssues: t.procedure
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
    .output(
      z.object({
        issues: z
          .array(
            z.object({
              fixInfo: z
                .object({
                  fixedIn: z
                    .array(z.any())
                    .meta({
                      description:
                        'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                    })
                    .exactOptional(),
                  isFixable: z
                    .boolean()
                    .meta({
                      description:
                        "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                    })
                    .exactOptional(),
                  isPartiallyFixable: z
                    .boolean()
                    .meta({
                      description:
                        "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                    })
                    .exactOptional(),
                  isPatchable: z
                    .boolean()
                    .meta({ description: "Whether all the of issue's paths are patchable" })
                    .exactOptional(),
                  isPinnable: z
                    .boolean()
                    .meta({ description: 'Whether the issue can be fixed by pinning a transitive' })
                    .exactOptional(),
                  isUpgradable: z
                    .boolean()
                    .meta({ description: "Whether all of the issue's paths are upgradable" })
                    .exactOptional(),
                  nearestFixedInVersion: z
                    .string()
                    .meta({
                      description:
                        'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'The identifier of the issue' }),
              ignoreReasons: z
                .array(z.any())
                .meta({ description: 'The list of reasons why the issue was ignored' })
                .exactOptional(),
              introducedThrough: z
                .array(z.any())
                .meta({
                  description:
                    'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                })
                .exactOptional(),
              isIgnored: z.boolean().meta({ description: 'Whether the issue has been ignored' }),
              isPatched: z
                .boolean()
                .meta({
                  description: 'Whether the issue has been patched (Non-IaC projects only)',
                }),
              issueData: z
                .strictObject({
                  CVSSv3: z
                    .string()
                    .meta({
                      description:
                        'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                    }),
                  credit: z
                    .array(z.any())
                    .meta({
                      description:
                        'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                    }),
                  cvssScore: z
                    .number()
                    .meta({
                      description:
                        'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                    }),
                  description: z.string(),
                  disclosureTime: z
                    .string()
                    .meta({ description: 'The date that the vulnerability was first disclosed' }),
                  exploitMaturity: z
                    .string()
                    .meta({ description: 'The exploit maturity of the issue' }),
                  id: z.string().meta({ description: 'The identifier of the issue' }),
                  identifiers: z
                    .object({
                      CVE: z
                        .array(z.any())
                        .meta({ description: 'Common Vulnerability Enumeration identifiers' })
                        .exactOptional(),
                      CWE: z
                        .array(z.any())
                        .meta({ description: 'Common Weakness Enumeration identifiers' })
                        .exactOptional(),
                      OSVDB: z
                        .array(z.any())
                        .meta({
                          description:
                            'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'External identifiers assigned to the issue (Non-IaC projects only)',
                    }),
                  isMaliciousPackage: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the issue is intentional, indicating a malicious package',
                    }),
                  language: z
                    .string()
                    .meta({ description: 'The language of the issue (Non-IaC projects only)' }),
                  nearestFixedInVersion: z
                    .string()
                    .meta({
                      description:
                        'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                    }),
                  originalSeverity: z
                    .string()
                    .meta({
                      description:
                        'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                    }),
                  patches: z
                    .array(z.any())
                    .meta({
                      description:
                        'A list of patches available for the given issue (Non-IaC projects only)',
                    }),
                  path: z
                    .string()
                    .meta({
                      description:
                        'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                    }),
                  publicationTime: z
                    .string()
                    .meta({
                      description:
                        'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                    }),
                  semver: z
                    .object({
                      unaffected: z
                        .string()
                        .meta({ description: 'The ranges that are unaffected by the issue' })
                        .exactOptional(),
                      vulnerable: z
                        .array(z.any())
                        .meta({
                          description:
                            'The ranges that are vulnerable to the issue. May be an array or a string.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                    }),
                  severity: z
                    .string()
                    .meta({
                      description: 'The severity status of the issue, after policies are applied',
                    }),
                  title: z.string().meta({ description: 'The issue title' }),
                  url: z
                    .string()
                    .meta({ description: 'URL to a page containing information about the issue' }),
                  violatedPolicyPublicId: z
                    .string()
                    .meta({
                      description: 'The ID of the violated policy in the issue (IaC projects only)',
                    }),
                })
                .meta({ description: 'The details of the issue' }),
              issueType: z
                .string()
                .meta({ description: "type of the issue ('vuln', 'license' or 'configuration')" }),
              links: z
                .object({
                  paths: z
                    .string()
                    .meta({
                      description: 'The URL for the dependency paths that introduce this issue',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Onward links from this record (Non-IaC projects only)' })
                .exactOptional(),
              pkgName: z.string().meta({ description: 'The package name (Non-IaC projects only)' }),
              pkgVersions: z
                .array(z.string())
                .meta({ description: 'List of affected package versions (Non-IaC projects only)' }),
              priority: z
                .object({
                  factors: z
                    .array(z.any())
                    .meta({
                      description:
                        'The list of factors that contributed to the priority of the issue',
                    })
                    .exactOptional(),
                  score: z
                    .number()
                    .meta({ description: 'The priority score of the issue' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Information about the priority of the issue (Non-IaC projects only)',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of identified issues' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdAttributes: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        projectId: z.string(),
        criticality: z.array(z.any()).exactOptional(),
        environment: z.array(z.any()).exactOptional(),
        lifecycle: z.array(z.any()).exactOptional(),
      }),
    )
    .output(
      z.object({
        attributes: z
          .object({
            criticality: z.array(z.any()).exactOptional(),
            environment: z.array(z.any()).exactOptional(),
            lifecycle: z.array(z.any()).exactOptional(),
          })
          .meta({ description: 'Attributes now applied to the project' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdDeactivate: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdDepGraph: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string() }))
    .output(
      z.object({
        depGraph: z
          .object({
            graph: z
              .object({
                nodes: z
                  .array(
                    z.object({
                      deps: z
                        .array(
                          z.object({
                            nodeId: z.string().meta({ description: 'The id of the node' }),
                          }),
                        )
                        .meta({ description: 'A list of the direct dependencies of the package' }),
                      nodeId: z.string().meta({ description: 'The internal id of the node' }),
                      pkgId: z.string().meta({ description: 'The id of the package' }),
                    }),
                  )
                  .meta({ description: 'A list of the first-level packages' })
                  .exactOptional(),
                rootNodeId: z.string().meta({ description: 'The internal id of the root node' }),
              })
              .meta({ description: 'A directional graph of the packages in the project' }),
            pkgManager: z
              .object({
                name: z.string().meta({ description: 'The name of the package manager' }),
                repositories: z.array(z.object({ alias: z.string() })).exactOptional(),
                version: z
                  .string()
                  .meta({ description: 'The version of the package manager' })
                  .exactOptional(),
              })
              .meta({ description: 'The package manager of the project' }),
            pkgs: z
              .array(
                z.object({
                  id: z.string().meta({ description: 'The internal id of the package' }),
                  info: z.object({
                    name: z.string().meta({ description: 'The name of the package' }),
                    version: z
                      .string()
                      .meta({ description: 'The version of the package' })
                      .exactOptional(),
                  }),
                }),
              )
              .meta({ description: 'A list of dependencies in the project' }),
            schemaVersion: z
              .string()
              .meta({ description: 'The scheme version of the depGraph object' }),
          })
          .meta({ description: 'The dependency-graph object' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdHistory: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        projectId: z.string(),
        perPage: z.number().exactOptional(),
        page: z.number().exactOptional(),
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
    .output(
      z.object({
        snapshots: z
          .array(
            z.object({
              created: z.string().meta({ description: 'The date that the snapshot was taken' }),
              id: z.string().meta({ description: 'The snapshot identifier' }),
              imageBaseImage: z.string().exactOptional(),
              imageId: z.string().exactOptional(),
              imagePlatform: z.string().exactOptional(),
              imageTag: z.string().exactOptional(),
              issueCounts: z
                .object({
                  license: z
                    .object({
                      critical: z
                        .number()
                        .meta({ description: 'Number of critical severity vulnerabilities' }),
                      high: z
                        .number()
                        .meta({ description: 'Number of high severity vulnerabilities' }),
                      low: z
                        .number()
                        .meta({ description: 'Number of low severity vulnerabilities' }),
                      medium: z
                        .number()
                        .meta({ description: 'Number of medium severity vulnerabilities' }),
                    })
                    .exactOptional(),
                  sast: z
                    .object({
                      critical: z
                        .number()
                        .meta({ description: 'Number of critical severity vulnerabilities' }),
                      high: z
                        .number()
                        .meta({ description: 'Number of high severity vulnerabilities' }),
                      low: z
                        .number()
                        .meta({ description: 'Number of low severity vulnerabilities' }),
                      medium: z
                        .number()
                        .meta({ description: 'Number of medium severity vulnerabilities' }),
                    })
                    .exactOptional(),
                  vuln: z
                    .object({
                      critical: z
                        .number()
                        .meta({ description: 'Number of critical severity vulnerabilities' }),
                      high: z
                        .number()
                        .meta({ description: 'Number of high severity vulnerabilities' }),
                      low: z
                        .number()
                        .meta({ description: 'Number of low severity vulnerabilities' }),
                      medium: z
                        .number()
                        .meta({ description: 'Number of medium severity vulnerabilities' }),
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Number of known vulnerabilities in the project, not including ignored issues',
                }),
              method: z
                .enum(['api', 'cli', 'recurring', 'web', 'web-test', 'wizard'])
                .meta({ description: 'The method by which this snapshot was created.' })
                .exactOptional(),
              totalDependencies: z
                .number()
                .meta({ description: 'Number of dependencies of the project' }),
            }),
          )
          .meta({
            description:
              "A list of the project's snapshots, ordered according to date (latest first).",
          })
          .exactOptional(),
        total: z.number().meta({ description: 'The total number of results' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssues: t.procedure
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
    .output(
      z.object({
        issues: z
          .array(
            z.object({
              fixInfo: z
                .object({
                  fixedIn: z
                    .array(z.any())
                    .meta({
                      description:
                        'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                    })
                    .exactOptional(),
                  isFixable: z
                    .boolean()
                    .meta({
                      description:
                        "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                    })
                    .exactOptional(),
                  isPartiallyFixable: z
                    .boolean()
                    .meta({
                      description:
                        "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                    })
                    .exactOptional(),
                  isPatchable: z
                    .boolean()
                    .meta({ description: "Whether all the of issue's paths are patchable" })
                    .exactOptional(),
                  isPinnable: z
                    .boolean()
                    .meta({ description: 'Whether the issue can be fixed by pinning a transitive' })
                    .exactOptional(),
                  isUpgradable: z
                    .boolean()
                    .meta({ description: "Whether all of the issue's paths are upgradable" })
                    .exactOptional(),
                  nearestFixedInVersion: z
                    .string()
                    .meta({
                      description:
                        'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'The identifier of the issue' }),
              ignoreReasons: z
                .array(z.any())
                .meta({ description: 'The list of reasons why the issue was ignored' })
                .exactOptional(),
              introducedThrough: z
                .array(z.any())
                .meta({
                  description:
                    'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                })
                .exactOptional(),
              isIgnored: z.boolean().meta({ description: 'Whether the issue has been ignored' }),
              isPatched: z
                .boolean()
                .meta({
                  description: 'Whether the issue has been patched (Non-IaC projects only)',
                }),
              issueData: z
                .strictObject({
                  CVSSv3: z
                    .string()
                    .meta({
                      description:
                        'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                    }),
                  credit: z
                    .array(z.any())
                    .meta({
                      description:
                        'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                    }),
                  cvssScore: z
                    .number()
                    .meta({
                      description:
                        'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                    }),
                  description: z.string(),
                  disclosureTime: z
                    .string()
                    .meta({ description: 'The date that the vulnerability was first disclosed' }),
                  exploitMaturity: z
                    .string()
                    .meta({ description: 'The exploit maturity of the issue' }),
                  id: z.string().meta({ description: 'The identifier of the issue' }),
                  identifiers: z
                    .object({
                      CVE: z
                        .array(z.any())
                        .meta({ description: 'Common Vulnerability Enumeration identifiers' })
                        .exactOptional(),
                      CWE: z
                        .array(z.any())
                        .meta({ description: 'Common Weakness Enumeration identifiers' })
                        .exactOptional(),
                      OSVDB: z
                        .array(z.any())
                        .meta({
                          description:
                            'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'External identifiers assigned to the issue (Non-IaC projects only)',
                    }),
                  isMaliciousPackage: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the issue is intentional, indicating a malicious package',
                    }),
                  language: z
                    .string()
                    .meta({ description: 'The language of the issue (Non-IaC projects only)' }),
                  nearestFixedInVersion: z
                    .string()
                    .meta({
                      description:
                        'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                    }),
                  originalSeverity: z
                    .string()
                    .meta({
                      description:
                        'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                    }),
                  patches: z
                    .array(z.any())
                    .meta({
                      description:
                        'A list of patches available for the given issue (Non-IaC projects only)',
                    }),
                  path: z
                    .string()
                    .meta({
                      description:
                        'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                    }),
                  publicationTime: z
                    .string()
                    .meta({
                      description:
                        'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                    }),
                  semver: z
                    .object({
                      unaffected: z
                        .string()
                        .meta({ description: 'The ranges that are unaffected by the issue' })
                        .exactOptional(),
                      vulnerable: z
                        .array(z.any())
                        .meta({
                          description:
                            'The ranges that are vulnerable to the issue. May be an array or a string.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                    }),
                  severity: z
                    .string()
                    .meta({
                      description: 'The severity status of the issue, after policies are applied',
                    }),
                  title: z.string().meta({ description: 'The issue title' }),
                  url: z
                    .string()
                    .meta({ description: 'URL to a page containing information about the issue' }),
                  violatedPolicyPublicId: z
                    .string()
                    .meta({
                      description: 'The ID of the violated policy in the issue (IaC projects only)',
                    }),
                })
                .meta({ description: 'The details of the issue' }),
              issueType: z
                .string()
                .meta({ description: "type of the issue ('vuln', 'license' or 'configuration')" }),
              links: z
                .object({
                  paths: z
                    .string()
                    .meta({
                      description: 'The URL for the dependency paths that introduce this issue',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Onward links from this record (Non-IaC projects only)' })
                .exactOptional(),
              pkgName: z.string().meta({ description: 'The package name (Non-IaC projects only)' }),
              pkgVersions: z
                .array(z.string())
                .meta({ description: 'List of affected package versions (Non-IaC projects only)' }),
              priority: z
                .object({
                  factors: z
                    .array(z.any())
                    .meta({
                      description:
                        'The list of factors that contributed to the priority of the issue',
                    })
                    .exactOptional(),
                  score: z
                    .number()
                    .meta({ description: 'The priority score of the issue' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Information about the priority of the issue (Non-IaC projects only)',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of identified issues' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPaths: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        projectId: z.string(),
        snapshotId: z.string(),
        issueId: z.string(),
        perPage: z.number().default(100).exactOptional(),
        page: z.number().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }))
    .output(IgnorePathSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }))
    .output(z.array(z.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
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
    .output(IgnorePathSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string(), issueId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIgnores: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string() }))
    .output(IssueIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIssueIssueIdPaths: t.procedure
    .input(
      z.object({
        orgId: z.string(),
        projectId: z.string(),
        issueId: z.string(),
        snapshotId: z.string().default('latest').exactOptional(),
        perPage: z.number().default(100).exactOptional(),
        page: z.number().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdJiraIssues: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdMove: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string() }))
    .output(
      z.object({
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
          .meta({
            description: 'The age (in days) that an automatic dependency check is valid for',
          })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdSettings: t.procedure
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
          .meta({
            description: 'The age (in days) that an automatic dependency check is valid for',
          })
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
    .output(
      z.object({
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
          .meta({
            description: 'The age (in days) that an automatic dependency check is valid for',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(z.object({ orgId: z.string(), projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdTags: t.procedure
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
    .output(
      z.object({
        tags: z
          .array(z.any())
          .meta({ description: 'Tags now applied to the project' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdTagsRemove: t.procedure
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
    .output(
      z.object({
        tags: z
          .array(z.any())
          .meta({ description: 'Tags now applied to the project' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjects: t.procedure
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
    .output(
      z.object({
        org: z
          .object({
            id: z.string().meta({ description: 'The identifier of the org' }).exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        projects: z
          .array(
            z.object({
              attributes: z
                .object({
                  criticality: z.array(z.any()).exactOptional(),
                  environment: z.array(z.any()).exactOptional(),
                  lifecycle: z.array(z.any()).exactOptional(),
                })
                .meta({ description: 'Applied project attributes' })
                .exactOptional(),
              branch: z
                .string()
                .nullable()
                .meta({ description: 'The monitored branch (if available)' })
                .exactOptional(),
              browseUrl: z
                .string()
                .meta({ description: 'URL with project overview' })
                .exactOptional(),
              created: z
                .string()
                .meta({ description: 'The date that the project was created on' })
                .exactOptional(),
              id: z.string().meta({ description: 'The project identifier' }).exactOptional(),
              imageBaseImage: z
                .string()
                .meta({ description: 'For docker projects shows the base image' })
                .exactOptional(),
              imageCluster: z
                .string()
                .meta({ description: 'For Kubernetes projects shows the origin cluster name' })
                .exactOptional(),
              imageId: z
                .string()
                .meta({ description: 'For docker projects shows the ID of the image' })
                .exactOptional(),
              imagePlatform: z
                .string()
                .meta({ description: 'For docker projects shows the platform of the image' })
                .exactOptional(),
              imageTag: z
                .string()
                .meta({ description: 'For docker projects shows the tag of the image' })
                .exactOptional(),
              importingUser: z
                .object({
                  email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
                  id: z.string().meta({ description: 'The ID of the user.' }).exactOptional(),
                  name: z.string().meta({ description: 'The name of the user.' }).exactOptional(),
                  username: z
                    .string()
                    .meta({ description: 'The username of the user.' })
                    .exactOptional(),
                })
                .meta({ description: 'The user who imported the project' })
                .exactOptional(),
              isMonitored: z
                .boolean()
                .meta({
                  description:
                    'Describes if a project is currently monitored or it is de-activated',
                })
                .exactOptional(),
              issueCountsBySeverity: z
                .object({
                  critical: z
                    .number()
                    .meta({ description: 'Number of critical severity vulnerabilities' })
                    .exactOptional(),
                  high: z
                    .number()
                    .meta({ description: 'Number of high severity vulnerabilities' })
                    .exactOptional(),
                  low: z
                    .number()
                    .meta({ description: 'Number of low severity vulnerabilities' })
                    .exactOptional(),
                  medium: z
                    .number()
                    .meta({ description: 'Number of medium severity vulnerabilities' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Number of known vulnerabilities in the project, not including ignored issues',
                })
                .exactOptional(),
              lastTestedDate: z
                .string()
                .meta({
                  description:
                    'The date on which the most recent test was conducted for this project',
                })
                .exactOptional(),
              name: z.string().exactOptional(),
              origin: z
                .string()
                .meta({ description: 'The origin the project was added from' })
                .exactOptional(),
              owner: z
                .object({})
                .nullable()
                .meta({
                  description:
                    'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                })
                .exactOptional(),
              readOnly: z
                .boolean()
                .meta({ description: 'Whether the project is read-only' })
                .exactOptional(),
              remoteRepoUrl: z
                .string()
                .meta({
                  description:
                    'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                })
                .exactOptional(),
              tags: z.array(z.any()).meta({ description: 'List of applied tags' }).exactOptional(),
              targetReference: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                })
                .exactOptional(),
              testFrequency: z
                .string()
                .meta({
                  description:
                    "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                })
                .exactOptional(),
              totalDependencies: z
                .number()
                .meta({ description: 'Number of dependencies of the project' })
                .exactOptional(),
              type: z
                .string()
                .meta({ description: 'The package manager of the project' })
                .exactOptional(),
            }),
          )
          .meta({ description: "A list of org's projects" })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProvision: t.procedure
    .input(z.object({ orgId: z.string() }))
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProvision: t.procedure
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
    .output(
      z.object({
        created: z
          .string()
          .meta({ description: 'Timestamp of when this provision record was created.' })
          .exactOptional(),
        email: z.string().meta({ description: 'The email of the user.' }).exactOptional(),
        role: z
          .string()
          .meta({ description: 'Name of the role granted for this user.' })
          .exactOptional(),
        rolePublicId: z
          .string()
          .meta({ description: 'ID of the role to granted for this user.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProvision: t.procedure
    .input(z.object({ orgId: z.string() }))
    .output(
      z.object({ ok: z.boolean().meta({ description: 'Deletion succeeded.' }).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdSettings: t.procedure
    .input(z.object({ orgId: z.string() }))
    .output(
      z.object({
        requestAccess: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether requesting access to the organization is enabled.' }),
          })
          .meta({
            description:
              'Will only be returned if `API_KEY` has read access to request access settings.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdSettings: t.procedure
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
    .output(
      z.object({
        requestAccess: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether requesting access to the organization is enabled.' }),
          })
          .meta({
            description:
              'Will only be returned if `API_KEY` has read access to request access settings.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdWebhooks: t.procedure.input(z.object({ orgId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrgOrgIdWebhooks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdWebhooksWebhookId: t.procedure
    .input(z.object({ orgId: z.string(), webhookId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdWebhooksWebhookId: t.procedure
    .input(z.object({ orgId: z.string(), webhookId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdWebhooksWebhookIdPing: t.procedure
    .input(z.object({ orgId: z.string(), webhookId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
