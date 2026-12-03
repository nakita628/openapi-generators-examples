import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IgnorePathSchema, IssueIdSchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  postOrg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The group ID. The `API_KEY` must have access to this group.',
            }),
          ),
          name: Schema.String.annotate({ description: 'The name of the new organization' }),
          sourceOrgId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              groupId: '4a18d42f-0706-4ad0-b127-24078731fbed',
              name: 'new-org',
              sourceOrgId: '6b4a3261-b68f-43a0-9218-1f082e77f879',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdAudit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number),
          sortOrder: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "User email address. Will fetch only audit logs originated from this user's actions. Ignored if the userId filter is set.",
                }),
              ),
              event: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'Will return only logs for this specific event. Only one of event and excludeEvent may be specified in a request.',
                }),
              ),
              excludeEvent: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'Will return logs except logs for this event. Only one of event and excludeEvent may be specified in a request.',
                }),
              ),
              projectId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Will return only logs for this specific project.',
                }),
              ),
              userId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "User public ID. Will fetch only audit logs originated from this user's actions.",
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdDependencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          sortBy: Schema.Literals([
            'projects',
            'dependency',
            'severity',
            'dependenciesWithIssues',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('dependency'))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          perPage: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filters: Schema.optionalKey(
            Schema.Struct({
              depStatus: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default)',
                }),
              ),
              dependencies: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description:
                    'The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA)',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              licenses: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of license IDs to filter the results by',
                }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of project IDs to filter the results by',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severities to filter the results by',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              copyright: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The copyright notices for the package',
                }),
              ),
              dependenciesWithIssues: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'The identifiers of dependencies with issues that are depended upon as a result of this dependency',
                }),
              ),
              deprecatedVersions: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The numbers for those versions that are marked as deprecated',
                }),
              ),
              firstPublishedDate: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The timestamp for when the specified package was first published.',
                }),
              ),
              id: Schema.String.annotate({ description: 'The identifier of the package' }),
              isDeprecated: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'True if the latest version of the package is marked as deprecated; False otherwise.',
                }),
              ),
              issuesCritical: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The number of critical severity issues in this dependency',
                }),
              ),
              issuesHigh: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The number of high severity issues in this dependency',
                }),
              ),
              issuesLow: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The number of low severity issues in this dependency',
                }),
              ),
              issuesMedium: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The number of medium severity issues in this dependency',
                }),
              ),
              latestVersion: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The latest version available for the specified package',
                }),
              ),
              latestVersionPublishedDate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The timestamp for when the latest version of the specified package was published.',
                }),
              ),
              licenses: Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'The identifier of the license' }),
                  license: Schema.String.annotate({ description: 'The type of the license' }),
                  title: Schema.String.annotate({ description: 'The title of the license' }),
                }),
              ).annotate({ description: 'The licenses of the dependency' }),
              name: Schema.String.annotate({ description: 'The name of the package' }),
              projects: Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'The identifier of the project' }),
                  name: Schema.String.annotate({ description: 'The name of the project' }),
                }),
              ).annotate({ description: 'The projects which depend on the dependency' }),
              type: Schema.String.annotate({ description: 'The package type of the dependency' }),
              version: Schema.String.annotate({ description: 'The version of the package' }),
            }),
          ).annotate({ description: 'A list of issues' }),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The number of results returned' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdEntitlementEntitlementKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          entitlementKey: Schema.Literals(['licenses', 'reports', 'fullVulnDB']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdEntitlements: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          body: Schema.Union([
            Schema.Struct({
              credentials: Schema.Union([
                Schema.Struct({
                  AcrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `name.azurecr.io`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  ArtifactoryCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `name.jfrog.io`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  AzureReposCredentials: Schema.optionalKey(
                    Schema.Struct({ url: Schema.String, username: Schema.String }),
                  ),
                }),
                Schema.Struct({
                  BitbucketCloudCredentials: Schema.optionalKey(
                    Schema.Struct({ password: Schema.String, username: Schema.String }),
                  ),
                }),
                Schema.Struct({
                  BitbucketServerCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      url: Schema.String,
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  DigitalOceanCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      token: Schema.String.annotate({ description: 'Personal Access Token' }),
                    }),
                  ),
                }),
                Schema.Struct({
                  DockerHubCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String.annotate({ description: 'Access Token' }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  EcrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      region: Schema.String.annotate({ description: 'e.g.: `eu-west-3`' }),
                      roleArn: Schema.String.annotate({
                        description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                      }),
                    }),
                  ),
                }),
                Schema.Struct({
                  GcrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String.annotate({ description: 'JSON key file' }),
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                      }),
                    }),
                  ),
                }),
                Schema.Struct({
                  GitHubCredentials: Schema.optionalKey(Schema.Struct({ token: Schema.String })),
                }),
                Schema.Struct({
                  GitHubCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({ description: 'e.g.: `ghcr.io`' }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  GitHubEnterpriseCredentials: Schema.optionalKey(
                    Schema.Struct({ token: Schema.String, url: Schema.String }),
                  ),
                }),
                Schema.Struct({
                  GitLabCredentials: Schema.optionalKey(
                    Schema.Struct({
                      token: Schema.String,
                      url: Schema.optionalKey(
                        Schema.String.annotate({ description: 'for self-hosted GitLab only' }),
                      ),
                    }),
                  ),
                }),
                Schema.Struct({
                  GitLabCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `your.gitlab.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  GoogleArtifactCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String.annotate({ description: 'JSON key file' }),
                      registryBase: Schema.String.annotate({
                        description:
                          'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                      }),
                    }),
                  ),
                }),
                Schema.Struct({
                  HarborCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `your.harbor.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  NexusCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `your.nexus.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  QuayCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `quay.io`, `your.quay.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
              ]).annotate({ description: 'credentials for given integration' }),
              type: Schema.Literals([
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
              ]).annotate({ description: 'integration type' }),
            }).annotate({
              jsonSchemaExamples: [{ credentials: { token: 'GITHUB_TOKEN' }, type: 'github' }],
            }),
            Schema.Struct({
              broker: Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
                description: 'brokered integration settings',
              }),
              type: Schema.Literals([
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
              ]).annotate({ description: 'integration type' }),
            }).annotate({
              jsonSchemaExamples: [{ broker: { enabled: true }, type: 'bitbucket-server' }],
            }),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdIntegrationsIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          integrationId: Schema.String,
          body: Schema.Union([
            Schema.Struct({
              broker: Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
                description: 'brokered integration settings',
              }),
              type: Schema.Literals([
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
              ]).annotate({ description: 'integration type' }),
            }).annotate({ jsonSchemaExamples: [{ broker: { enabled: true }, type: 'github' }] }),
            Schema.Struct({
              credentials: Schema.Union([
                Schema.Struct({
                  AcrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `name.azurecr.io`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  ArtifactoryCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `name.jfrog.io`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  AzureReposCredentials: Schema.optionalKey(
                    Schema.Struct({ url: Schema.String, username: Schema.String }),
                  ),
                }),
                Schema.Struct({
                  BitbucketCloudCredentials: Schema.optionalKey(
                    Schema.Struct({ password: Schema.String, username: Schema.String }),
                  ),
                }),
                Schema.Struct({
                  BitbucketServerCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      url: Schema.String,
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  DigitalOceanCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      token: Schema.String.annotate({ description: 'Personal Access Token' }),
                    }),
                  ),
                }),
                Schema.Struct({
                  DockerHubCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String.annotate({ description: 'Access Token' }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  EcrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      region: Schema.String.annotate({ description: 'e.g.: `eu-west-3`' }),
                      roleArn: Schema.String.annotate({
                        description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                      }),
                    }),
                  ),
                }),
                Schema.Struct({
                  GcrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String.annotate({ description: 'JSON key file' }),
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                      }),
                    }),
                  ),
                }),
                Schema.Struct({
                  GitHubCredentials: Schema.optionalKey(Schema.Struct({ token: Schema.String })),
                }),
                Schema.Struct({
                  GitHubCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({ description: 'e.g.: `ghcr.io`' }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  GitHubEnterpriseCredentials: Schema.optionalKey(
                    Schema.Struct({ token: Schema.String, url: Schema.String }),
                  ),
                }),
                Schema.Struct({
                  GitLabCredentials: Schema.optionalKey(
                    Schema.Struct({
                      token: Schema.String,
                      url: Schema.optionalKey(
                        Schema.String.annotate({ description: 'for self-hosted GitLab only' }),
                      ),
                    }),
                  ),
                }),
                Schema.Struct({
                  GitLabCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `your.gitlab.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  GoogleArtifactCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String.annotate({ description: 'JSON key file' }),
                      registryBase: Schema.String.annotate({
                        description:
                          'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                      }),
                    }),
                  ),
                }),
                Schema.Struct({
                  HarborCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `your.harbor.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  NexusCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `your.nexus.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  QuayCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `quay.io`, `your.quay.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
              ]).annotate({ description: 'credentials for given integration' }),
              type: Schema.Literals([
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
              ]).annotate({ description: 'integration type' }),
            }).annotate({
              jsonSchemaExamples: [{ credentials: { token: 'GITLAB_TOKEN' }, type: 'gitlab' }],
            }),
            Schema.Struct({
              broker: Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
                description: 'brokered integration settings',
              }),
              credentials: Schema.Union([
                Schema.Struct({
                  AcrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `name.azurecr.io`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  ArtifactoryCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `name.jfrog.io`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  AzureReposCredentials: Schema.optionalKey(
                    Schema.Struct({ url: Schema.String, username: Schema.String }),
                  ),
                }),
                Schema.Struct({
                  BitbucketCloudCredentials: Schema.optionalKey(
                    Schema.Struct({ password: Schema.String, username: Schema.String }),
                  ),
                }),
                Schema.Struct({
                  BitbucketServerCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      url: Schema.String,
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  DigitalOceanCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      token: Schema.String.annotate({ description: 'Personal Access Token' }),
                    }),
                  ),
                }),
                Schema.Struct({
                  DockerHubCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String.annotate({ description: 'Access Token' }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  EcrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      region: Schema.String.annotate({ description: 'e.g.: `eu-west-3`' }),
                      roleArn: Schema.String.annotate({
                        description: 'e.g.: `arn:aws:iam::<account-id>:role/<newRole>`',
                      }),
                    }),
                  ),
                }),
                Schema.Struct({
                  GcrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String.annotate({ description: 'JSON key file' }),
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io`',
                      }),
                    }),
                  ),
                }),
                Schema.Struct({
                  GitHubCredentials: Schema.optionalKey(Schema.Struct({ token: Schema.String })),
                }),
                Schema.Struct({
                  GitHubCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({ description: 'e.g.: `ghcr.io`' }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  GitHubEnterpriseCredentials: Schema.optionalKey(
                    Schema.Struct({ token: Schema.String, url: Schema.String }),
                  ),
                }),
                Schema.Struct({
                  GitLabCredentials: Schema.optionalKey(
                    Schema.Struct({
                      token: Schema.String,
                      url: Schema.optionalKey(
                        Schema.String.annotate({ description: 'for self-hosted GitLab only' }),
                      ),
                    }),
                  ),
                }),
                Schema.Struct({
                  GitLabCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `your.gitlab.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  GoogleArtifactCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String.annotate({ description: 'JSON key file' }),
                      registryBase: Schema.String.annotate({
                        description:
                          'e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev`',
                      }),
                    }),
                  ),
                }),
                Schema.Struct({
                  HarborCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `your.harbor.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  NexusCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `your.nexus.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
                Schema.Struct({
                  QuayCrCredentials: Schema.optionalKey(
                    Schema.Struct({
                      password: Schema.String,
                      registryBase: Schema.String.annotate({
                        description: 'e.g.: `quay.io`, `your.quay.host`',
                      }),
                      username: Schema.String,
                    }),
                  ),
                }),
              ]).annotate({ description: 'credentials for given integration' }),
              type: Schema.Literals([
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
              ]).annotate({ description: 'integration type' }),
            }).annotate({
              jsonSchemaExamples: [
                {
                  broker: { enabled: false },
                  credentials: { token: 'GITHUB_TOKEN' },
                  type: 'github',
                },
              ],
            }),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdIntegrationsIntegrationIdAuthentication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          integrationId: Schema.String,
          destinationOrgPublicId: Schema.String.annotate({
            description:
              'The organization public ID. The `API_KEY` must have access to this organization.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdIntegrationsIntegrationIdImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          integrationId: Schema.String,
          body: Schema.Union([
            Schema.Struct({
              exclusionGlobs: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'a comma-separated list of up to 10 folder names to exclude from scanning (each folder name must not exceed 100 characters). If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                }),
              ),
              files: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
              ),
              target: Schema.optionalKey(
                Schema.Struct({
                  branch: Schema.String.annotate({
                    description:
                      'default branch of the repo (Please contact support if you want to import a non default repo branch)',
                  }),
                  name: Schema.String.annotate({ description: 'name of the repo' }),
                  owner: Schema.String.annotate({
                    description:
                      'for Github: account owner of the repository; for Azure Repos, this is `Project ID`; for Bitbucket Cloud, this is the `Workspace ID`',
                  }),
                }),
              ),
            }).annotate({
              jsonSchemaExamples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { branch: 'main', name: 'goof', owner: 'org-security' },
                },
              ],
            }),
            Schema.Struct({
              exclusionGlobs: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                }),
              ),
              files: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
              ),
              target: Schema.optionalKey(
                Schema.Struct({
                  branch: Schema.String.annotate({ description: 'repo branch' }),
                  id: Schema.Number.annotate({ description: 'id of the repo' }),
                }),
              ),
            }).annotate({
              jsonSchemaExamples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { branch: 'develop', id: 11 },
                },
              ],
            }),
            Schema.Struct({
              exclusionGlobs: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'a comma-separated list of up to 10 folder names to exclude from scanning. If not specified, it will default to "fixtures, tests, \\_\\_tests\\_\\_, node_modules". If an empty string is provided - no folders will be excluded. This attribute is only respected with Open Source and Container scan targets.',
                }),
              ),
              files: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
              ),
              target: Schema.optionalKey(
                Schema.Struct({
                  branch: Schema.optionalKey(
                    Schema.String.annotate({ description: 'target branch name' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'custom name for the project' }),
                  ),
                  projectKey: Schema.String.annotate({ description: 'project key' }),
                  repoSlug: Schema.String.annotate({ description: 'slug of the repo' }),
                }),
              ),
            }).annotate({
              jsonSchemaExamples: [
                {
                  files: [{ path: 'example/package.json' }],
                  target: { projectKey: 'SNYK_REPOS', repoSlug: 'test' },
                },
              ],
            }),
            Schema.Struct({
              files: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
              ),
              target: Schema.optionalKey(
                Schema.Struct({
                  appId: Schema.String.annotate({ description: 'ID of the app' }),
                  slugId: Schema.String.annotate({ description: 'ID of the slug' }),
                }),
              ),
            }).annotate({
              jsonSchemaExamples: [{ files: [{ path: '' }], target: { appId: '', slugId: '' } }],
            }),
            Schema.Struct({
              files: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
              ),
              target: Schema.optionalKey(
                Schema.Struct({
                  functionId: Schema.String.annotate({ description: 'ID of the app' }),
                }),
              ),
            }).annotate({
              jsonSchemaExamples: [{ files: [{ path: '' }], target: { functionId: '' } }],
            }),
            Schema.Struct({
              files: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({ description: 'an array of file objects' }),
              ),
              target: Schema.optionalKey(
                Schema.Struct({ appId: Schema.String.annotate({ description: 'ID of the app' }) }),
              ),
            }).annotate({ jsonSchemaExamples: [{ files: [{ path: '' }], target: { appId: '' } }] }),
            Schema.Struct({
              target: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.String.annotate({
                    description: 'image name including tag prefixed by organization name',
                  }),
                }),
              ),
            }).annotate({
              jsonSchemaExamples: [{ target: { name: 'organization/repository:tag' } }],
            }),
            Schema.Struct({
              target: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.String.annotate({ description: 'image name including tag' }),
                }),
              ),
            }).annotate({ jsonSchemaExamples: [{ target: { name: 'repository:tag' } }] }),
            Schema.Struct({
              target: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.String.annotate({
                    description: 'image name including tag prefixed by project id or project name',
                  }),
                }),
              ),
            }).annotate({ jsonSchemaExamples: [{ target: { name: 'project/repository:tag' } }] }),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsIntegrationIdImportJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String, jobId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'the time when an import job was created represented as a [UTC (ISO-8601)](https://tools.ietf.org/html/rfc3339) string',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: "A uuid representing the job's id" }),
          ),
          logs: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'all organizations imported by the job',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'a string representing the status of a job.\n\nOne of: pending, failed, aborted or complete.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsIntegrationIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, integrationId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdIntegrationsIntegrationIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          integrationId: Schema.String,
          autoDepUpgradeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Defines if the functionality is enabled' }),
          ),
          autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'A list of strings defining what dependencies should be ignored',
            }),
          ),
          autoDepUpgradeLimit: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
            }),
          ),
          autoDepUpgradeMinAge: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The age (in days) that an automatic dependency check is valid for',
            }),
          ),
          autoRemediationPrs: Schema.optionalKey(
            Schema.Struct({
              backlogPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of prioritized backlog issues',
                }),
              ),
              freshPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                }),
              ),
              usePatchRemediation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, allows using patched remediation',
                }),
              ),
            }).annotate({ description: 'Defines automatic remediation policies' }),
          ),
          dockerfileSCMEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
            }),
          ),
          manualRemediationPrs: Schema.optionalKey(
            Schema.Struct({
              usePatchRemediation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, allows using patched remediation',
                }),
              ),
            }).annotate({ description: 'Defines manual remediation policies' }),
          ),
          pullRequestAssignment: Schema.optionalKey(
            Schema.Struct({
              assignees: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    "an array of usernames that have contributed to the organization's project(s).",
                }),
              ),
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "if the organization's project(s) will assign Snyk pull requests.",
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['auto', 'manual']).annotate({
                  description:
                    'a string representing the type of assignment your projects require.',
                }),
              ),
            }).annotate({ description: 'assign Snyk pull requests' }),
          ),
          pullRequestFailOnAnyVulns: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
            }),
          ),
          pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
            }),
          ),
          pullRequestTestEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If opened PRs should be tested' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoDepUpgradeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Defines if the functionality is enabled' }),
          ),
          autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'A list of strings defining what dependencies should be ignored',
            }),
          ),
          autoDepUpgradeLimit: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'A limit on how many automatic dependency upgrade PRs can be opened simultaneously',
            }),
          ),
          autoDepUpgradeMinAge: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The age (in days) that an automatic dependency check is valid for',
            }),
          ),
          autoRemediationPrs: Schema.optionalKey(
            Schema.Struct({
              backlogPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of prioritized backlog issues',
                }),
              ),
              freshPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                }),
              ),
              usePatchRemediation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, allows using patched remediation',
                }),
              ),
            }).annotate({ description: 'Defines automatic remediation policies' }),
          ),
          dockerfileSCMEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes',
            }),
          ),
          manualRemediationPrs: Schema.optionalKey(
            Schema.Struct({
              usePatchRemediation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, allows using patched remediation',
                }),
              ),
            }).annotate({ description: 'Defines manual remediation policies' }),
          ),
          pullRequestAssignment: Schema.optionalKey(
            Schema.Struct({
              assignees: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    "an array of usernames that have contributed to the organization's project(s).",
                }),
              ),
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "if the organization's project(s) will assign Snyk pull requests.",
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['auto', 'manual']).annotate({
                  description:
                    'a string representing the type of assignment your projects require.',
                }),
              ),
            }).annotate({ description: 'assign Snyk pull requests' }),
          ),
          pullRequestFailOnAnyVulns: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If an opened PR should fail to be validated if any vulnerable dependencies have been detected',
            }),
          ),
          pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If an opened PR only should fail its validation if any dependencies are marked as being of high severity',
            }),
          ),
          pullRequestTestEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If opened PRs should be tested' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdIntegrationsType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, type: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alphanumeric UUID including - with a limit of 36 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email of the user.' }),
          ),
          isAdmin: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '(optional) Set the role as admin.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          sortBy: Schema.Literals(['license', 'dependencies', 'projects', 'severity']).pipe(
            Schema.withDecodingDefault(Effect.succeed('license')),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({
              dependencies: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of dependency IDs to filter the results by',
                }),
              ),
              languages: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The type of languages to filter the results by',
                }),
              ),
              licenses: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of license IDs to filter the results by',
                }),
              ),
              projects: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'The list of project IDs to filter the results by',
                }),
              ),
              severity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severities to filter the results by',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              dependencies: Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'The identifier of the package' }),
                  name: Schema.String.annotate({ description: 'The name of the package' }),
                  packageManager: Schema.String.annotate({
                    description: 'The package manager of the dependency',
                  }),
                  version: Schema.String.annotate({ description: 'The version of the package' }),
                }),
              ).annotate({
                description:
                  'The dependencies of projects in the organization which have the license',
              }),
              id: Schema.String.annotate({ description: 'The identifier of the license' }),
              instructions: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Custom instructions assigned to this license',
                }),
              ),
              projects: Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'The identifier of the project' }),
                  name: Schema.String.annotate({ description: 'The name of the project' }),
                }),
              ).annotate({ description: 'The projects which contain the license' }),
              severity: Schema.optionalKey(
                Schema.Literals(['none', 'high', 'medium', 'low']).annotate({
                  description: 'The severity assigned to this license',
                }),
              ),
            }),
          ).annotate({ description: 'A list of licenses' }),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The number of results returned' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          includeGroupAdmins: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdMembersUpdateUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          userId: Schema.String,
          rolePublicId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new role public ID to update the user to.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          userId: Schema.String,
          role: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new role of the user, "admin" or "collaborator".',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, userId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdNotificationSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
          'project-imported': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
          'test-limit': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
          'weekly-report': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdNotificationSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
          'project-imported': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
          'test-limit': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
          'weekly-report': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'new-issues-remediations': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
              issueSeverity: Schema.Literals(['all', 'high']).annotate({
                description:
                  'The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
              issueType: Schema.Literals(['all', 'vuln', 'license', 'none']).annotate({
                description:
                  'Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType)',
              }),
            }),
          ),
          'project-imported': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
          'test-limit': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
          'weekly-report': Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether notifications should be sent',
              }),
              inherited: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the setting was found on the requested context directly or inherited from a parent',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({
              criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            }).annotate({ description: 'Applied project attributes' }),
          ),
          branch: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The monitored branch (if available)',
            }),
          ),
          browseUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL with project overview' }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({ description: 'The date that the project was created on' }),
          ),
          hostname: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The hostname for a CLI project, null if not set',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The project identifier' })),
          imageBaseImage: Schema.optionalKey(
            Schema.String.annotate({ description: 'For docker projects shows the base image' }),
          ),
          imageCluster: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For Kubernetes projects shows the origin cluster name',
            }),
          ),
          imageId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For docker projects shows the ID of the image',
            }),
          ),
          imagePlatform: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For docker projects shows the platform of the image',
            }),
          ),
          imageTag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For docker projects shows the tag of the image',
            }),
          ),
          importingUser: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({ description: 'The email of the user.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the user.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the user.' }),
              ),
              username: Schema.optionalKey(
                Schema.String.annotate({ description: 'The username of the user.' }),
              ),
            }).annotate({ description: 'The user who imported the project' }),
          ),
          isMonitored: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Describes if a project is currently monitored or it is de-activated',
            }),
          ),
          issueCountsBySeverity: Schema.optionalKey(
            Schema.Struct({
              critical: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of critical severity vulnerabilities',
                }),
              ),
              high: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Number of high severity vulnerabilities' }),
              ),
              low: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Number of low severity vulnerabilities' }),
              ),
              medium: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of medium severity vulnerabilities',
                }),
              ),
            }).annotate({
              description:
                'Number of known vulnerabilities in the project, not including ignored issues',
            }),
          ),
          lastTestedDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date on which the most recent test was conducted for this project',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          origin: Schema.optionalKey(
            Schema.String.annotate({ description: 'The origin the project was added from' }),
          ),
          owner: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
            }),
          ),
          readOnly: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the project is read-only' }),
          ),
          remediation: Schema.optionalKey(
            Schema.Struct({
              patch: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                }),
              ),
              pin: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                }),
              ),
              upgrade: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                }),
              ),
            }).annotate({ description: 'Remediation data (if available)' }),
          ),
          remoteRepoUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'List of applied tags' }),
          ),
          targetReference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
            }),
          ),
          testFrequency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
            }),
          ),
          totalDependencies: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of dependencies of the project' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The package manager of the project' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The branch that this project should be monitoring',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'A user to assign as the project owner.' }),
              ),
            }).annotate({
              description:
                'Set to `null` to remove all ownership. User must be a member of the same organization as the project.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({
              criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            }).annotate({ description: 'Applied project attributes' }),
          ),
          branch: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The monitored branch (if available)',
            }),
          ),
          browseUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL with project overview' }),
          ),
          created: Schema.optionalKey(
            Schema.String.annotate({ description: 'The date that the project was created on' }),
          ),
          hostname: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The hostname for a CLI project, null if not set',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The project identifier' })),
          imageBaseImage: Schema.optionalKey(
            Schema.String.annotate({ description: 'For docker projects shows the base image' }),
          ),
          imageCluster: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For Kubernetes projects shows the origin cluster name',
            }),
          ),
          imageId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For docker projects shows the ID of the image',
            }),
          ),
          imagePlatform: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For docker projects shows the platform of the image',
            }),
          ),
          imageTag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For docker projects shows the tag of the image',
            }),
          ),
          importingUser: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({ description: 'The email of the user.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the user.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the user.' }),
              ),
              username: Schema.optionalKey(
                Schema.String.annotate({ description: 'The username of the user.' }),
              ),
            }).annotate({ description: 'The user who imported the project' }),
          ),
          isMonitored: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Describes if a project is currently monitored or it is de-activated',
            }),
          ),
          issueCountsBySeverity: Schema.optionalKey(
            Schema.Struct({
              critical: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of critical severity vulnerabilities',
                }),
              ),
              high: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Number of high severity vulnerabilities' }),
              ),
              low: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Number of low severity vulnerabilities' }),
              ),
              medium: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Number of medium severity vulnerabilities',
                }),
              ),
            }).annotate({
              description:
                'Number of known vulnerabilities in the project, not including ignored issues',
            }),
          ),
          lastTestedDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date on which the most recent test was conducted for this project',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          origin: Schema.optionalKey(
            Schema.String.annotate({ description: 'The origin the project was added from' }),
          ),
          owner: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
            }),
          ),
          readOnly: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the project is read-only' }),
          ),
          remediation: Schema.optionalKey(
            Schema.Struct({
              patch: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Recommended patches to apply to the project\n\n(object)\n   paths (array) - List of paths to the vulnerable dependency that can be patched',
                }),
              ),
              pin: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Recommended pins to apply to the project (Python only)\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade\n    + isTransitive (boolean) - Describes if the dependency to be pinned is a transitive dependency',
                }),
              ),
              upgrade: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Recommended upgrades to apply to the project\n\n(object)\n    + upgradeTo (string, required) - `package@version` to upgrade to\n    + upgrades (array[string], required) -  List of `package@version` that will be upgraded as part of this upgrade\n    + vulns (array[string], required) - List of vulnerability ids that will be fixed as part of this upgrade',
                }),
              ),
            }).annotate({ description: 'Remediation data (if available)' }),
          ),
          remoteRepoUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'List of applied tags' }),
          ),
          targetReference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
            }),
          ),
          testFrequency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
            }),
          ),
          totalDependencies: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of dependencies of the project' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The package manager of the project' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdAggregatedIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          filters: Schema.optionalKey(
            Schema.Struct({
              exploitMaturity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                }),
              ),
              priority: Schema.optionalKey(
                Schema.Struct({
                  score: Schema.optionalKey(
                    Schema.Struct({
                      max: Schema.optionalKey(Schema.Number),
                      min: Schema.optionalKey(Schema.Number),
                    }).annotate({
                      description: 'Include issues where the priority score is between min and max',
                    }),
                  ),
                }).annotate({
                  description: 'The priority to filter the issues by (Non-IaC projects only)',
                }),
              ),
              severities: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'The type of issues to filter the results by (Non-IaC projects only)',
                }),
              ),
            }),
          ),
          includeDescription: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            }),
          ),
          includeIntroducedThrough: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issues: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                fixInfo: Schema.optionalKey(
                  Schema.Struct({
                    fixedIn: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description:
                          'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                      }),
                    ),
                    isFixable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                      }),
                    ),
                    isPartiallyFixable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                      }),
                    ),
                    isPatchable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "Whether all the of issue's paths are patchable",
                      }),
                    ),
                    isPinnable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the issue can be fixed by pinning a transitive',
                      }),
                    ),
                    isUpgradable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "Whether all of the issue's paths are upgradable",
                      }),
                    ),
                    nearestFixedInVersion: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                  }),
                ),
                id: Schema.String.annotate({ description: 'The identifier of the issue' }),
                ignoreReasons: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'The list of reasons why the issue was ignored',
                  }),
                ),
                introducedThrough: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description:
                      'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                  }),
                ),
                isIgnored: Schema.Boolean.annotate({
                  description: 'Whether the issue has been ignored',
                }),
                isPatched: Schema.Boolean.annotate({
                  description: 'Whether the issue has been patched (Non-IaC projects only)',
                }),
                issueData: Schema.StructWithRest(
                  Schema.Struct({
                    CVSSv3: Schema.String.annotate({
                      description:
                        'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                    }),
                    credit: Schema.Array(Schema.Unknown).annotate({
                      description:
                        'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                    }),
                    cvssScore: Schema.Number.annotate({
                      description:
                        'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                    }),
                    description: Schema.String,
                    disclosureTime: Schema.String.annotate({
                      description: 'The date that the vulnerability was first disclosed',
                    }),
                    exploitMaturity: Schema.String.annotate({
                      description: 'The exploit maturity of the issue',
                    }),
                    id: Schema.String.annotate({ description: 'The identifier of the issue' }),
                    identifiers: Schema.Struct({
                      CVE: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'Common Vulnerability Enumeration identifiers',
                        }),
                      ),
                      CWE: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'Common Weakness Enumeration identifiers',
                        }),
                      ),
                      OSVDB: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description:
                            'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                        }),
                      ),
                    }).annotate({
                      description:
                        'External identifiers assigned to the issue (Non-IaC projects only)',
                    }),
                    isMaliciousPackage: Schema.Boolean.annotate({
                      description:
                        'Whether the issue is intentional, indicating a malicious package',
                    }),
                    language: Schema.String.annotate({
                      description: 'The language of the issue (Non-IaC projects only)',
                    }),
                    nearestFixedInVersion: Schema.String.annotate({
                      description:
                        'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                    }),
                    originalSeverity: Schema.String.annotate({
                      description:
                        'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                    }),
                    patches: Schema.Array(Schema.Unknown).annotate({
                      description:
                        'A list of patches available for the given issue (Non-IaC projects only)',
                    }),
                    path: Schema.String.annotate({
                      description:
                        'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                    }),
                    publicationTime: Schema.String.annotate({
                      description:
                        'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                    }),
                    semver: Schema.Struct({
                      unaffected: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The ranges that are unaffected by the issue',
                        }),
                      ),
                      vulnerable: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description:
                            'The ranges that are vulnerable to the issue. May be an array or a string.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                    }),
                    severity: Schema.String.annotate({
                      description: 'The severity status of the issue, after policies are applied',
                    }),
                    title: Schema.String.annotate({ description: 'The issue title' }),
                    url: Schema.String.annotate({
                      description: 'URL to a page containing information about the issue',
                    }),
                    violatedPolicyPublicId: Schema.String.annotate({
                      description: 'The ID of the violated policy in the issue (IaC projects only)',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'CVSSv3',
                          'credit',
                          'cvssScore',
                          'description',
                          'disclosureTime',
                          'exploitMaturity',
                          'id',
                          'identifiers',
                          'isMaliciousPackage',
                          'language',
                          'nearestFixedInVersion',
                          'originalSeverity',
                          'patches',
                          'path',
                          'publicationTime',
                          'semver',
                          'severity',
                          'title',
                          'url',
                          'violatedPolicyPublicId',
                        ].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'The details of the issue' }),
                issueType: Schema.String.annotate({
                  description: "type of the issue ('vuln', 'license' or 'configuration')",
                }),
                links: Schema.optionalKey(
                  Schema.Struct({
                    paths: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The URL for the dependency paths that introduce this issue',
                      }),
                    ),
                  }).annotate({
                    description: 'Onward links from this record (Non-IaC projects only)',
                  }),
                ),
                pkgName: Schema.String.annotate({
                  description: 'The package name (Non-IaC projects only)',
                }),
                pkgVersions: Schema.Array(Schema.String).annotate({
                  description: 'List of affected package versions (Non-IaC projects only)',
                }),
                priority: Schema.optionalKey(
                  Schema.Struct({
                    factors: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description:
                          'The list of factors that contributed to the priority of the issue',
                      }),
                    ),
                    score: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The priority score of the issue' }),
                    ),
                  }).annotate({
                    description:
                      'Information about the priority of the issue (Non-IaC projects only)',
                  }),
                ),
              }),
            ).annotate({ description: 'An array of identified issues' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({
              criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            }).annotate({ description: 'Attributes now applied to the project' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdDeactivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdDepGraph: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          depGraph: Schema.Struct({
            graph: Schema.Struct({
              nodes: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    deps: Schema.Array(
                      Schema.Struct({
                        nodeId: Schema.String.annotate({ description: 'The id of the node' }),
                      }),
                    ).annotate({ description: 'A list of the direct dependencies of the package' }),
                    nodeId: Schema.String.annotate({ description: 'The internal id of the node' }),
                    pkgId: Schema.String.annotate({ description: 'The id of the package' }),
                  }),
                ).annotate({ description: 'A list of the first-level packages' }),
              ),
              rootNodeId: Schema.String.annotate({
                description: 'The internal id of the root node',
              }),
            }).annotate({ description: 'A directional graph of the packages in the project' }),
            pkgManager: Schema.Struct({
              name: Schema.String.annotate({ description: 'The name of the package manager' }),
              repositories: Schema.optionalKey(
                Schema.Array(Schema.Struct({ alias: Schema.String })),
              ),
              version: Schema.optionalKey(
                Schema.String.annotate({ description: 'The version of the package manager' }),
              ),
            }).annotate({ description: 'The package manager of the project' }),
            pkgs: Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({ description: 'The internal id of the package' }),
                info: Schema.Struct({
                  name: Schema.String.annotate({ description: 'The name of the package' }),
                  version: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The version of the package' }),
                  ),
                }),
              }),
            ).annotate({ description: 'A list of dependencies in the project' }),
            schemaVersion: Schema.String.annotate({
              description: 'The scheme version of the depGraph object',
            }),
          }).annotate({ description: 'The dependency-graph object' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          perPage: Schema.optionalKey(Schema.Number),
          page: Schema.optionalKey(Schema.Number),
          filters: Schema.optionalKey(
            Schema.Struct({
              imageId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'For container projects, filter by the ID of the image',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          snapshots: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                created: Schema.String.annotate({
                  description: 'The date that the snapshot was taken',
                }),
                id: Schema.String.annotate({ description: 'The snapshot identifier' }),
                imageBaseImage: Schema.optionalKey(Schema.String),
                imageId: Schema.optionalKey(Schema.String),
                imagePlatform: Schema.optionalKey(Schema.String),
                imageTag: Schema.optionalKey(Schema.String),
                issueCounts: Schema.Struct({
                  license: Schema.optionalKey(
                    Schema.Struct({
                      critical: Schema.Number.annotate({
                        description: 'Number of critical severity vulnerabilities',
                      }),
                      high: Schema.Number.annotate({
                        description: 'Number of high severity vulnerabilities',
                      }),
                      low: Schema.Number.annotate({
                        description: 'Number of low severity vulnerabilities',
                      }),
                      medium: Schema.Number.annotate({
                        description: 'Number of medium severity vulnerabilities',
                      }),
                    }),
                  ),
                  sast: Schema.optionalKey(
                    Schema.Struct({
                      critical: Schema.Number.annotate({
                        description: 'Number of critical severity vulnerabilities',
                      }),
                      high: Schema.Number.annotate({
                        description: 'Number of high severity vulnerabilities',
                      }),
                      low: Schema.Number.annotate({
                        description: 'Number of low severity vulnerabilities',
                      }),
                      medium: Schema.Number.annotate({
                        description: 'Number of medium severity vulnerabilities',
                      }),
                    }),
                  ),
                  vuln: Schema.optionalKey(
                    Schema.Struct({
                      critical: Schema.Number.annotate({
                        description: 'Number of critical severity vulnerabilities',
                      }),
                      high: Schema.Number.annotate({
                        description: 'Number of high severity vulnerabilities',
                      }),
                      low: Schema.Number.annotate({
                        description: 'Number of low severity vulnerabilities',
                      }),
                      medium: Schema.Number.annotate({
                        description: 'Number of medium severity vulnerabilities',
                      }),
                    }),
                  ),
                }).annotate({
                  description:
                    'Number of known vulnerabilities in the project, not including ignored issues',
                }),
                method: Schema.optionalKey(
                  Schema.Literals([
                    'api',
                    'cli',
                    'recurring',
                    'web',
                    'web-test',
                    'wizard',
                  ]).annotate({ description: 'The method by which this snapshot was created.' }),
                ),
                totalDependencies: Schema.Number.annotate({
                  description: 'Number of dependencies of the project',
                }),
              }),
            ).annotate({
              description:
                "A list of the project's snapshots, ordered according to date (latest first).",
            }),
          ),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total number of results' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          snapshotId: Schema.String,
          filters: Schema.optionalKey(
            Schema.Struct({
              exploitMaturity: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'The exploit maturity levels of issues to filter the results by (Non-IaC projects only)',
                }),
              ),
              ignored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              patched: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only)',
                }),
              ),
              priority: Schema.optionalKey(
                Schema.Struct({
                  score: Schema.optionalKey(
                    Schema.Struct({
                      max: Schema.optionalKey(Schema.Number),
                      min: Schema.optionalKey(Schema.Number),
                    }).annotate({
                      description: 'Include issues where the priority score is between min and max',
                    }),
                  ),
                }).annotate({
                  description: 'The priority to filter the issues by (Non-IaC projects only)',
                }),
              ),
              severities: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'The type of issues to filter the results by (Non-IaC projects only)',
                }),
              ),
            }),
          ),
          includeDescription: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
            }),
          ),
          includeIntroducedThrough: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issues: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                fixInfo: Schema.optionalKey(
                  Schema.Struct({
                    fixedIn: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description:
                          'The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries',
                      }),
                    ),
                    isFixable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                      }),
                    ),
                    isPartiallyFixable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading).  An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager supports it.",
                      }),
                    ),
                    isPatchable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "Whether all the of issue's paths are patchable",
                      }),
                    ),
                    isPinnable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the issue can be fixed by pinning a transitive',
                      }),
                    ),
                    isUpgradable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "Whether all of the issue's paths are upgradable",
                      }),
                    ),
                    nearestFixedInVersion: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Nearest version which includes a fix for the issue. This is populated for container projects only.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only)',
                  }),
                ),
                id: Schema.String.annotate({ description: 'The identifier of the issue' }),
                ignoreReasons: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'The list of reasons why the issue was ignored',
                  }),
                ),
                introducedThrough: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description:
                      'The list of what introduced the issue (it is available only for container project with Dockerfile)',
                  }),
                ),
                isIgnored: Schema.Boolean.annotate({
                  description: 'Whether the issue has been ignored',
                }),
                isPatched: Schema.Boolean.annotate({
                  description: 'Whether the issue has been patched (Non-IaC projects only)',
                }),
                issueData: Schema.StructWithRest(
                  Schema.Struct({
                    CVSSv3: Schema.String.annotate({
                      description:
                        'The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only)',
                    }),
                    credit: Schema.Array(Schema.Unknown).annotate({
                      description:
                        'The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only)',
                    }),
                    cvssScore: Schema.Number.annotate({
                      description:
                        'The CVSS score that results from running the CVSSv3 string (Non-IaC projects only)',
                    }),
                    description: Schema.String,
                    disclosureTime: Schema.String.annotate({
                      description: 'The date that the vulnerability was first disclosed',
                    }),
                    exploitMaturity: Schema.String.annotate({
                      description: 'The exploit maturity of the issue',
                    }),
                    id: Schema.String.annotate({ description: 'The identifier of the issue' }),
                    identifiers: Schema.Struct({
                      CVE: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'Common Vulnerability Enumeration identifiers',
                        }),
                      ),
                      CWE: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'Common Weakness Enumeration identifiers',
                        }),
                      ),
                      OSVDB: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description:
                            'Identifiers assigned by the Open Source Vulnerability Database (OSVDB)',
                        }),
                      ),
                    }).annotate({
                      description:
                        'External identifiers assigned to the issue (Non-IaC projects only)',
                    }),
                    isMaliciousPackage: Schema.Boolean.annotate({
                      description:
                        'Whether the issue is intentional, indicating a malicious package',
                    }),
                    language: Schema.String.annotate({
                      description: 'The language of the issue (Non-IaC projects only)',
                    }),
                    nearestFixedInVersion: Schema.String.annotate({
                      description:
                        'Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only)',
                    }),
                    originalSeverity: Schema.String.annotate({
                      description:
                        'The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied',
                    }),
                    patches: Schema.Array(Schema.Unknown).annotate({
                      description:
                        'A list of patches available for the given issue (Non-IaC projects only)',
                    }),
                    path: Schema.String.annotate({
                      description:
                        'Path to the resource property violating the policy within the scanned project. (IaC projects only)',
                    }),
                    publicationTime: Schema.String.annotate({
                      description:
                        'The date that the vulnerability was first published by Snyk (Non-IaC projects only)',
                    }),
                    semver: Schema.Struct({
                      unaffected: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The ranges that are unaffected by the issue',
                        }),
                      ),
                      vulnerable: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description:
                            'The ranges that are vulnerable to the issue. May be an array or a string.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only)',
                    }),
                    severity: Schema.String.annotate({
                      description: 'The severity status of the issue, after policies are applied',
                    }),
                    title: Schema.String.annotate({ description: 'The issue title' }),
                    url: Schema.String.annotate({
                      description: 'URL to a page containing information about the issue',
                    }),
                    violatedPolicyPublicId: Schema.String.annotate({
                      description: 'The ID of the violated policy in the issue (IaC projects only)',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'CVSSv3',
                          'credit',
                          'cvssScore',
                          'description',
                          'disclosureTime',
                          'exploitMaturity',
                          'id',
                          'identifiers',
                          'isMaliciousPackage',
                          'language',
                          'nearestFixedInVersion',
                          'originalSeverity',
                          'patches',
                          'path',
                          'publicationTime',
                          'semver',
                          'severity',
                          'title',
                          'url',
                          'violatedPolicyPublicId',
                        ].includes(key),
                      ),
                    ),
                  )
                  .annotate({ description: 'The details of the issue' }),
                issueType: Schema.String.annotate({
                  description: "type of the issue ('vuln', 'license' or 'configuration')",
                }),
                links: Schema.optionalKey(
                  Schema.Struct({
                    paths: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The URL for the dependency paths that introduce this issue',
                      }),
                    ),
                  }).annotate({
                    description: 'Onward links from this record (Non-IaC projects only)',
                  }),
                ),
                pkgName: Schema.String.annotate({
                  description: 'The package name (Non-IaC projects only)',
                }),
                pkgVersions: Schema.Array(Schema.String).annotate({
                  description: 'List of affected package versions (Non-IaC projects only)',
                }),
                priority: Schema.optionalKey(
                  Schema.Struct({
                    factors: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description:
                          'The list of factors that contributed to the priority of the issue',
                      }),
                    ),
                    score: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The priority score of the issue' }),
                    ),
                  }).annotate({
                    description:
                      'Information about the priority of the issue (Non-IaC projects only)',
                  }),
                ),
              }),
            ).annotate({ description: 'An array of identified issues' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPaths: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          snapshotId: Schema.String,
          issueId: Schema.String,
          perPage: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IgnorePathSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          issueId: Schema.String,
          disregardIfFixable: Schema.Boolean.annotate({
            description: 'Only ignore the issue if no upgrade or patch is available.',
          }),
          expires: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp that the issue will no longer be ignored.',
            }),
          ),
          ignorePath: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The path to ignore (default is `*` which represents all paths).',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'The reason that the issue was ignored.' }),
          ),
          reasonType: Schema.Literals(['not-vulnerable', 'wont-fix', 'temporary-ignore']).annotate({
            description: 'The classification of the ignore.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IgnorePathSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectIdIgnoreIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgId: Schema.String, projectId: Schema.String, issueId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIgnores: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(IssueIdSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueId: Schema.String,
          orgId: Schema.String,
          projectId: Schema.String,
          fields: Schema.optionalKey(
            Schema.Struct({
              issuetype: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                }),
              ),
              project: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdIssueIssueIdPaths: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          issueId: Schema.String,
          snapshotId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))),
          perPage: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdJiraIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          targetOrgId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoDepUpgradeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
            }),
          ),
          autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
            }),
          ),
          autoDepUpgradeLimit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The limit on auto dependency upgrade PRs.' }),
          ),
          autoDepUpgradeMinAge: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The age (in days) that an automatic dependency check is valid for',
            }),
          ),
          autoRemediationPrs: Schema.optionalKey(
            Schema.Struct({
              backlogPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                }),
              ),
              freshPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of prioritized backlog issues',
                }),
              ),
              usePatchRemediation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, allows using patched remediation',
                }),
              ),
            }).annotate({ description: 'Defines automatic remediation policies' }),
          ),
          pullRequestAssignment: Schema.optionalKey(
            Schema.Struct({
              assignees: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    "an array of usernames that have contributed to the organization's project(s).",
                }),
              ),
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "if the organization's project(s) will assign Snyk pull requests.",
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['auto', 'manual']).annotate({
                  description:
                    'a string representing the type of assignment your projects require.',
                }),
              ),
            }).annotate({ description: 'assign Snyk pull requests' }),
          ),
          pullRequestFailOnAnyVulns: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
            }),
          ),
          pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
            }),
          ),
          pullRequestTestEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          autoDepUpgradeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
            }),
          ),
          autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
            }),
          ),
          autoDepUpgradeLimit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The limit on auto dependency upgrade PRs.' }),
          ),
          autoDepUpgradeMinAge: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The age (in days) that an automatic dependency check is valid for',
            }),
          ),
          autoRemediationPrs: Schema.optionalKey(
            Schema.Struct({
              backlogPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                }),
              ),
              freshPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of prioritized backlog issues',
                }),
              ),
              usePatchRemediation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, allows using patched remediation',
                }),
              ),
            }).annotate({ description: 'Defines automatic remediation policies' }),
          ),
          pullRequestAssignment: Schema.optionalKey(
            Schema.Struct({
              assignees: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    "an array of usernames that have contributed to the organization's project(s).",
                }),
              ),
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "if the organization's project(s) will assign Snyk pull requests.",
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['auto', 'manual']).annotate({
                  description:
                    'a string representing the type of assignment your projects require.',
                }),
              ),
            }).annotate({ description: 'assign Snyk pull requests' }),
          ),
          pullRequestFailOnAnyVulns: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
            }),
          ),
          pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
            }),
          ),
          pullRequestTestEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autoDepUpgradeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, Snyk will raise dependency upgrade PRs automatically.',
            }),
          ),
          autoDepUpgradeIgnoredDependencies: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.',
            }),
          ),
          autoDepUpgradeLimit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The limit on auto dependency upgrade PRs.' }),
          ),
          autoDepUpgradeMinAge: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The age (in days) that an automatic dependency check is valid for',
            }),
          ),
          autoRemediationPrs: Schema.optionalKey(
            Schema.Struct({
              backlogPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified',
                }),
              ),
              freshPrsEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, allows automatic remediation of prioritized backlog issues',
                }),
              ),
              usePatchRemediation: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, allows using patched remediation',
                }),
              ),
            }).annotate({ description: 'Defines automatic remediation policies' }),
          ),
          pullRequestAssignment: Schema.optionalKey(
            Schema.Struct({
              assignees: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    "an array of usernames that have contributed to the organization's project(s).",
                }),
              ),
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "if the organization's project(s) will assign Snyk pull requests.",
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['auto', 'manual']).annotate({
                  description:
                    'a string representing the type of assignment your projects require.',
                }),
              ),
            }).annotate({ description: 'assign Snyk pull requests' }),
          ),
          pullRequestFailOnAnyVulns: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.',
            }),
          ),
          pullRequestFailOnlyForHighSeverity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities',
            }),
          ),
          pullRequestTestEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProjectProjectIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, projectId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alphanumeric including - and _ with a limit of 30 characters',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alphanumeric including - and _ with a limit of 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Tags now applied to the project',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjectProjectIdTagsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          projectId: Schema.String,
          key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alphanumeric including - and _ with a limit of 30 characters',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Alphanumeric including - and _ with a limit of 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Tags now applied to the project',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          filters: Schema.optionalKey(
            Schema.Struct({
              attributes: Schema.optionalKey(
                Schema.Struct({
                  criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                }).annotate({
                  description:
                    'When you filter by multiple values on a single attribute, you will return projects that have been assigned one or more of the values in the filter.\n\nWhen you filter by multiple attributes, you will return projects which have been assigned values of both attributes in the filter.',
                }),
              ),
              isMonitored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If set to `true`, only include projects which are monitored, if set to `false`, only include projects which are not monitored',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If supplied, only projects that have a name that **starts with** this value will be returned',
                }),
              ),
              origin: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If supplied, only projects that exactly match this origin will be returned',
                }),
              ),
              tags: Schema.optionalKey(
                Schema.Struct({
                  includes: Schema.optionalKey(
                    Schema.Array(Schema.Unknown).annotate({
                      description:
                        'A project must have all provided tags in order to be included in the response. A maximum of 3 tags can be supplied.',
                    }),
                  ),
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If supplied, only projects that exactly match this type will be returned',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The identifier of the org' }),
              ),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          projects: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                attributes: Schema.optionalKey(
                  Schema.Struct({
                    criticality: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    environment: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    lifecycle: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  }).annotate({ description: 'Applied project attributes' }),
                ),
                branch: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The monitored branch (if available)',
                  }),
                ),
                browseUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL with project overview' }),
                ),
                created: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The date that the project was created on',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The project identifier' }),
                ),
                imageBaseImage: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'For docker projects shows the base image',
                  }),
                ),
                imageCluster: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'For Kubernetes projects shows the origin cluster name',
                  }),
                ),
                imageId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'For docker projects shows the ID of the image',
                  }),
                ),
                imagePlatform: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'For docker projects shows the platform of the image',
                  }),
                ),
                imageTag: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'For docker projects shows the tag of the image',
                  }),
                ),
                importingUser: Schema.optionalKey(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The email of the user.' }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The ID of the user.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The name of the user.' }),
                    ),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The username of the user.' }),
                    ),
                  }).annotate({ description: 'The user who imported the project' }),
                ),
                isMonitored: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Describes if a project is currently monitored or it is de-activated',
                  }),
                ),
                issueCountsBySeverity: Schema.optionalKey(
                  Schema.Struct({
                    critical: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Number of critical severity vulnerabilities',
                      }),
                    ),
                    high: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Number of high severity vulnerabilities',
                      }),
                    ),
                    low: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Number of low severity vulnerabilities',
                      }),
                    ),
                    medium: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Number of medium severity vulnerabilities',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Number of known vulnerabilities in the project, not including ignored issues',
                  }),
                ),
                lastTestedDate: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The date on which the most recent test was conducted for this project',
                  }),
                ),
                name: Schema.optionalKey(Schema.String),
                origin: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The origin the project was added from' }),
                ),
                owner: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description:
                      'The user who owns the project, null if not set\n\n{\n    "id": "e713cf94-bb02-4ea0-89d9-613cce0caed2",\n    "name": "example-user@snyk.io",\n    "username": "exampleUser",\n    "email": "example-user@snyk.io"\n}',
                  }),
                ),
                readOnly: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Whether the project is read-only' }),
                ),
                remoteRepoUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The project remote repository url. Only set for projects imported via the Snyk CLI tool.',
                  }),
                ),
                tags: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({ description: 'List of applied tags' }),
                ),
                targetReference: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The identifier for which revision of the resource is scanned by Snyk. For example this may be a branch for SCM project, or a tag for a container image',
                  }),
                ),
                testFrequency: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The frequency of automated Snyk re-test. Can be 'daily', 'weekly or 'never'",
                  }),
                ),
                totalDependencies: Schema.optionalKey(
                  Schema.Number.annotate({ description: 'Number of dependencies of the project' }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The package manager of the project' }),
                ),
              }),
            ).annotate({ description: "A list of org's projects" }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdProvision: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdProvision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          email: Schema.String.annotate({ description: 'The email of the user.' }),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.',
            }),
          ),
          rolePublicId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the role to grant this user.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp of when this provision record was created.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email of the user.' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the role granted for this user.' }),
          ),
          rolePublicId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the role to granted for this user.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdProvision: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Deletion succeeded.' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestAccess: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether requesting access to the organization is enabled.',
              }),
            }).annotate({
              description:
                'Will only be returned if `API_KEY` has read access to request access settings.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrgOrgIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          requestAccess: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether requesting access to the organization is enabled.',
              }),
            }).annotate({
              description:
                'Can only be updated if `API_KEY` has edit access to request access settings.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestAccess: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.Boolean.annotate({
                description: 'Whether requesting access to the organization is enabled.',
              }),
            }).annotate({
              description:
                'Will only be returned if `API_KEY` has read access to request access settings.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.String,
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, webhookId: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, webhookId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgOrgIdWebhooksWebhookIdPing: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String, webhookId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
